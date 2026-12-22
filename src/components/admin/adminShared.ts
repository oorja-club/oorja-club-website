import type {
  ClubBatch,
  ClubDataBundle,
  ClubInquiry,
  ClubMemberProfile,
} from "@/types/domain";

export type AdminTabId =
  | "overview"
  | "announcements"
  | "magazine"
  | "site"
  | "achievements"
  | "people"
  | "inquiries"
  | "settings";

export const TOKEN_STORAGE_KEY = "oorja_admin_jwt";
export const GITHUB_TOKEN_STORAGE_KEY = "oorja_github_cms_token";

export function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function deriveInitials(name: string): string {
  const cleaned = name.replace(/[\[\]]/g, "").trim();
  if (!cleaned) return "OO";
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export async function uploadImageAsset({
  file,
  activeApi,
  authToken,
}: {
  file: File;
  activeApi: string;
  authToken: string;
}): Promise<{ url: string; filename: string; sizeBytes?: number }> {
  const allowed = ["image/png", "image/jpeg", "image/jpg", "image/webp", "image/gif"];
  if (!allowed.includes(file.type)) {
    throw new Error("Please choose a PNG, JPG, WebP, or GIF image.");
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Image must be under 5 MB.");
  }

  if (activeApi && authToken) {
    const res = await fetch(
      `${activeApi}/api/upload?filename=${encodeURIComponent(file.name)}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${authToken}`,
          "Content-Type": file.type,
          "X-Upload-Filename": file.name,
        },
        body: file,
      }
    );
    const payload = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(payload?.error || "Image upload failed.");
    return {
      url: String(payload.url),
      filename: String(payload.filename || file.name),
      sizeBytes: typeof payload.sizeBytes === "number" ? payload.sizeBytes : file.size,
    };
  }

  // Offline preview fallback: embed small images cleanly as data URLs
  if (file.size > 900 * 1024) {
    throw new Error(
      "Offline draft preview supports images up to 900 KB. Connect the backend server for up to 5 MB uploads."
    );
  }
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Could not read selected image."));
    reader.readAsDataURL(file);
  });
  return { url: dataUrl, filename: file.name, sizeBytes: file.size };
}

export async function uploadPdfAsset({
  file,
  activeApi,
  authToken,
}: {
  file: File;
  activeApi: string;
  authToken: string;
}): Promise<{ url: string; filename: string; sizeBytes: number }> {
  if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
    throw new Error("Please select a valid .pdf file.");
  }
  if (file.size > 25 * 1024 * 1024) {
    throw new Error("Magazine PDF must be 25 MB or smaller.");
  }
  if (!activeApi || !authToken) {
    throw new Error(
      "Direct PDF file upload requires signing into your connected backend server (or paste an external Google Drive / PDF link below)."
    );
  }

  const res = await fetch(
    `${activeApi}/api/upload?filename=${encodeURIComponent(file.name)}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${authToken}`,
        "Content-Type": "application/pdf",
        "X-Upload-Filename": file.name,
      },
      body: file,
    }
  );
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(payload?.error || "PDF upload failed.");
  return {
    url: String(payload.url),
    filename: file.name,
    sizeBytes: typeof payload.sizeBytes === "number" ? payload.sizeBytes : file.size,
  };
}

export interface SharedAdminProps {
  draft: ClubDataBundle;
  setDraft: React.Dispatch<React.SetStateAction<ClubDataBundle>>;
  busy: boolean;
  activeApi: string;
  authToken: string;
  backendOnline: boolean;
  persistSection: (
    nextBundle: ClubDataBundle,
    endpoint: string,
    payload: unknown,
    successMsg: string,
    method?: "PUT" | "POST" | "DELETE"
  ) => Promise<void>;
  notify: (kind: "ok" | "err", text: string) => void;
  setActiveTab: (tab: AdminTabId) => void;
}

export interface PeopleAdminProps extends SharedAdminProps {
  onSaveBatch: (batch: ClubBatch) => Promise<void>;
  onDeleteBatch: (batch: ClubBatch) => Promise<void>;
  onSaveMember: (member: ClubMemberProfile) => Promise<void>;
  onDeleteMember: (member: ClubMemberProfile) => Promise<void>;
}

export interface InboxAdminProps {
  inquiries: ClubInquiry[];
  backendOnline: boolean;
  loading: boolean;
  onRefresh: () => void;
  onToggleStatus: (item: ClubInquiry) => void;
  onDelete: (id: string) => void;
}
