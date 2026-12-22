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
import { normalizeClubBundle } from "@/lib/clubDataNormalize";
import type { ClubDataBundle } from "@/types/domain";

const PREVIEW_STORAGE_KEY = "oorja_admin_preview_draft";
const BACKEND_URL_STORAGE_KEY = "oorja_backend_api_url";
const SYNC_CHANNEL_NAME = "oorja-data-sync";

export type DataSourceMode = "static" | "api" | "preview";

interface ClubDataContextValue {
  data: ClubDataBundle;
  source: DataSourceMode;
  apiUrl: string;
  setApiUrl: (url: string) => void;
  applyLiveBundle: (next: ClubDataBundle) => void;
  refreshData: () => Promise<void>;
  savePreviewDraft: (next: ClubDataBundle) => void;
  clearPreviewDraft: () => void;
}

const ClubDataContext = createContext<ClubDataContextValue>({
  data: DEFAULT_CLUB_DATA,
  source: "static",
  apiUrl: "",
  setApiUrl: () => {},
  applyLiveBundle: () => {},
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
  if (src.startsWith("/uploads/")) {
    const base = apiUrl || resolveDefaultApiUrl();
    return base ? `${base}${src}` : src;
  }
  return withBasePath(src);
}

export function resolveDownloadUrl(src: string | undefined, apiUrl: string): string | undefined {
  const resolved = resolveAssetUrl(src, apiUrl);
  if (!resolved) return undefined;
  if (src?.startsWith("/uploads/")) {
    return resolved.includes("?") ? `${resolved}&download=1` : `${resolved}?download=1`;
  }
  return resolved;
}

function broadcastDataChange() {
  if (typeof window === "undefined" || typeof BroadcastChannel === "undefined") return;
  try {
    const ch = new BroadcastChannel(SYNC_CHANNEL_NAME);
    ch.postMessage({ type: "refresh", ts: Date.now() });
    ch.close();
  } catch {
    // Ignore channel errors on unsupported environments
  }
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

  const applyLiveBundle = useCallback((next: ClubDataBundle) => {
    const normalized = normalizeClubBundle(next, DEFAULT_CLUB_DATA);
    setData(normalized);
    setSource("api");
    broadcastDataChange();
  }, []);

  const refreshData = useCallback(async () => {
    if (typeof window === "undefined") return;

    // 1. Admin local preview draft takes highest priority when testing unpublished changes
    try {
      const previewRaw = window.localStorage.getItem(PREVIEW_STORAGE_KEY);
      if (previewRaw) {
        const parsed = JSON.parse(previewRaw) as Partial<ClubDataBundle>;
        if (parsed?.siteConfig && Array.isArray(parsed?.members)) {
          setData(normalizeClubBundle(parsed, DEFAULT_CLUB_DATA));
          setSource("preview");
          return;
        }
      }
    } catch {
      window.localStorage.removeItem(PREVIEW_STORAGE_KEY);
    }

    // 2 & 3. Fetch static JSON immediately alongside live REST API concurrently
    // (45s API budget allows Render free-tier cold starts to complete cleanly)
    const targetApi = resolveDefaultApiUrl();
    setApiUrlState(targetApi);

    let apiSettled = false;

    const loadStatic = async () => {
      try {
        const res = await fetch(withBasePath("/data/club-data.json"), {
          cache: "no-store",
        });
        if (res.ok && !apiSettled) {
          const fresh = (await res.json()) as Partial<ClubDataBundle>;
          if (!apiSettled && fresh?.siteConfig && Array.isArray(fresh?.members)) {
            setData(normalizeClubBundle(fresh, DEFAULT_CLUB_DATA));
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
          const payload = (await res.json()) as Partial<ClubDataBundle>;
          if (payload?.siteConfig && Array.isArray(payload?.members)) {
            apiSettled = true;
            setData(normalizeClubBundle(payload, DEFAULT_CLUB_DATA));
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

    let ch: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== "undefined") {
      try {
        ch = new BroadcastChannel(SYNC_CHANNEL_NAME);
        ch.addEventListener("message", () => {
          void refreshData();
        });
      } catch {
        ch = null;
      }
    }

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        void refreshData();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearTimeout(id);
      document.removeEventListener("visibilitychange", onVisibility);
      ch?.close();
    };
  }, [refreshData]);

  const savePreviewDraft = useCallback((next: ClubDataBundle) => {
    const normalized = normalizeClubBundle(next, DEFAULT_CLUB_DATA);
    setData(normalized);
    setSource("preview");
    if (typeof window !== "undefined") {
      window.localStorage.setItem(PREVIEW_STORAGE_KEY, JSON.stringify(normalized));
    }
    broadcastDataChange();
  }, []);

  const clearPreviewDraft = useCallback(() => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(PREVIEW_STORAGE_KEY);
    }
    broadcastDataChange();
    void refreshData();
  }, [refreshData]);

  return (
    <ClubDataContext.Provider
      value={{
        data,
        source,
        apiUrl,
        setApiUrl,
        applyLiveBundle,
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
