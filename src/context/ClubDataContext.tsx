"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_CLUB_DATA } from "@/content/defaultData";
import { withBasePath } from "@/lib/assets";
import type { ClubDataBundle } from "@/types/domain";

const PREVIEW_STORAGE_KEY = "oorja_admin_preview_draft";
const BACKEND_URL_STORAGE_KEY = "oorja_backend_api_url";

export type DataSourceMode = "static" | "api" | "preview";

interface ClubDataContextValue {
  data: ClubDataBundle;
  source: DataSourceMode;
  apiUrl: string;
  setApiUrl: (url: string) => void;
  refreshData: () => Promise<void>;
  savePreviewDraft: (next: ClubDataBundle) => void;
  clearPreviewDraft: () => void;
}

const ClubDataContext = createContext<ClubDataContextValue>({
  data: DEFAULT_CLUB_DATA,
  source: "static",
  apiUrl: "",
  setApiUrl: () => {},
  refreshData: async () => {},
  savePreviewDraft: () => {},
  clearPreviewDraft: () => {},
});

export function resolveDefaultApiUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (envUrl) return envUrl.replace(/\/+$/, "");

  if (typeof window !== "undefined") {
    const saved = window.localStorage.getItem(BACKEND_URL_STORAGE_KEY)?.trim();
    if (saved) return saved.replace(/\/+$/, "");
    if (
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1"
    ) {
      return "http://localhost:4000";
    }
  }
  return "";
}

export function resolveAssetUrl(src: string | undefined, apiUrl: string): string | undefined {
  if (!src) return undefined;
  if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("data:")) {
    return src;
  }
  if (src.startsWith("/uploads/") && apiUrl) {
    return `${apiUrl}${src}`;
  }
  return withBasePath(src);
}

export function ClubDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<ClubDataBundle>(DEFAULT_CLUB_DATA);
  const [source, setSource] = useState<DataSourceMode>("static");
  const [apiUrl, setApiUrlState] = useState<string>("");

  const setApiUrl = useCallback((url: string) => {
    const cleaned = url.trim().replace(/\/+$/, "");
    setApiUrlState(cleaned);
    if (typeof window !== "undefined") {
      if (cleaned) window.localStorage.setItem(BACKEND_URL_STORAGE_KEY, cleaned);
      else window.localStorage.removeItem(BACKEND_URL_STORAGE_KEY);
    }
  }, []);

  const refreshData = useCallback(async () => {
    if (typeof window === "undefined") return;

    // 1. Admin local preview draft takes highest priority for instant testing
    try {
      const previewRaw = window.localStorage.getItem(PREVIEW_STORAGE_KEY);
      if (previewRaw) {
        const parsed = JSON.parse(previewRaw) as ClubDataBundle;
        if (parsed?.siteConfig && Array.isArray(parsed?.members)) {
          setData(parsed);
          setSource("preview");
          return;
        }
      }
    } catch {
      window.localStorage.removeItem(PREVIEW_STORAGE_KEY);
    }

    // 2 & 3. Fetch fresh static JSON immediately alongside the live REST API
    // (45s API budget allows Render free-tier cold starts to resolve without delaying initial UI)
    const targetApi = resolveDefaultApiUrl();
    setApiUrlState(targetApi);

    let apiSettled = false;

    const loadStatic = async () => {
      try {
        const res = await fetch(withBasePath("/data/club-data.json"), {
          cache: "no-store",
        });
        if (res.ok && !apiSettled) {
          const fresh = (await res.json()) as ClubDataBundle;
          if (!apiSettled && fresh?.siteConfig && Array.isArray(fresh?.members)) {
            setData(fresh);
            setSource("static");
          }
        }
      } catch {
        // Keep bundled default fallback cleanly
      }
    };

    const loadApi = async () => {
      if (!targetApi) return;
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 45_000);
      try {
        const res = await fetch(`${targetApi}/api/content`, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (res.ok) {
          const payload = (await res.json()) as ClubDataBundle;
          if (payload?.siteConfig && Array.isArray(payload?.members)) {
            apiSettled = true;
            setData(payload);
            setSource("api");
          }
        }
      } catch {
        // Silent graceful fallback to static JSON when backend server isn't reachable
      } finally {
        window.clearTimeout(timer);
      }
    };

    await Promise.allSettled([loadStatic(), loadApi()]);
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => {
      void refreshData();
    }, 0);
    return () => window.clearTimeout(id);
  }, [refreshData]);

  const savePreviewDraft = useCallback((next: ClubDataBundle) => {
    setData(next);
    setSource("preview");
    if (typeof window !== "undefined") {
      window.localStorage.setItem(PREVIEW_STORAGE_KEY, JSON.stringify(next));
    }
  }, []);

  const clearPreviewDraft = useCallback(() => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(PREVIEW_STORAGE_KEY);
    }
    void refreshData();
  }, [refreshData]);

  return (
    <ClubDataContext.Provider
      value={{
        data,
        source,
        apiUrl,
        setApiUrl,
        refreshData,
        savePreviewDraft,
        clearPreviewDraft,
      }}
    >
      {children}
    </ClubDataContext.Provider>
  );
}

export function useClubData() {
  return useContext(ClubDataContext);
}
