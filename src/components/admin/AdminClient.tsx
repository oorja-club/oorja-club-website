"use client";

import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  CloudUpload,
  Download,
  ExternalLink,
  Inbox,
  KeyRound,
  Layers,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  Search,
  Server,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import { CLUB_WINGS_LIST } from "@/content/team";
import { resolveAssetUrl, resolveDefaultApiUrl, useClubData } from "@/context/ClubDataContext";
import { publishBundleToGitHub } from "@/lib/githubPublish";
import { cn } from "@/lib/cn";
import type {
  AchievementItem,
  ClubBatch,
  ClubDataBundle,
  ClubInquiry,
  ClubMemberProfile,
  ClubMentorProfile,
  ClubWingName,
  MagazineHighlight,
} from "@/types/domain";

type AdminTab =
  | "site"
  | "batches-members"
  | "achievements"
  | "magazine"
  | "mentors"
  | "inquiries"
  | "security";

const TOKEN_STORAGE_KEY = "oorja_admin_session_token";
const GITHUB_TOKEN_STORAGE_KEY = "oorja_github_cms_token";

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

function makeInitials(name: string): string {
  const cleaned = name.replace(/[\[\]]/g, "").trim();
  if (!cleaned) return "OO";
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function AdminClient() {
  const {
    data,
    source,
    apiUrl,
    setApiUrl,
    refreshData,
    savePreviewDraft,
    clearPreviewDraft,
  } = useClubData();

  const [syncedData, setSyncedData] = useState<ClubDataBundle>(data);
  const [draft, setDraft] = useState<ClubDataBundle>(data);
  if (data !== syncedData) {
    setSyncedData(data);
    setDraft(data);
  }
  const [activeTab, setActiveTab] = useState<AdminTab>("batches-members");

  // Connection & Auth state
  const [serverUrlInput, setServerUrlInput] = useState<string>("");
  const [backendOnline, setBackendOnline] = useState<boolean>(false);
  const [authConfigured, setAuthConfigured] = useState<boolean>(true);
  const [authToken, setAuthToken] = useState<string>("");
  const [offlineUnlocked, setOfflineUnlocked] = useState<boolean>(false);
  const [passcodeInput, setPasscodeInput] = useState<string>("");
  const [checkingServer, setCheckingServer] = useState<boolean>(false);

  // Publish & notification feedback
  const [busy, setBusy] = useState<boolean>(false);
  const [toast, setToast] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [ghToken, setGhToken] = useState<string>("");
  const [showPublishPanel, setShowPublishPanel] = useState<boolean>(false);

  // Batches & Members sub-state
  const [memberBatchFilter, setMemberBatchFilter] = useState<string>("All Batches");
  const [memberQuery, setMemberQuery] = useState<string>("");
  const [newBatchName, setNewBatchName] = useState("");
  const [newBatchSubtitle, setNewBatchSubtitle] = useState("");
  const [newBatchStatus, setNewBatchStatus] = useState("Active");
  const [editingMember, setEditingMember] = useState<ClubMemberProfile | null>(null);

  // Inquiries Inbox & Security state
  const [inquiries, setInquiries] = useState<ClubInquiry[]>([]);
  const [currentPassInput, setCurrentPassInput] = useState("");
  const [newPassInput, setNewPassInput] = useState("");

  const notify = useCallback((kind: "ok" | "err", text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 4000);
  }, []);

  const probeBackend = useCallback(
    async (targetUrl: string) => {
      const clean = targetUrl.trim().replace(/\/+$/, "");
      if (!clean) {
        setBackendOnline(false);
        return;
      }
      setCheckingServer(true);
      try {
        const health = await fetch(`${clean}/api/health`, { cache: "no-store" });
        if (!health.ok) throw new Error("Server unreachable");
        const status = (await fetch(`${clean}/api/auth/status`, {
          cache: "no-store",
        }).then((r) => r.json())) as { configured?: boolean };
        setBackendOnline(true);
        setAuthConfigured(Boolean(status.configured));
        setApiUrl(clean);
      } catch {
        setBackendOnline(false);
      } finally {
        setCheckingServer(false);
      }
    },
    [setApiUrl]
  );

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const initialUrl = apiUrl || resolveDefaultApiUrl() || "http://localhost:4000";
      setServerUrlInput(initialUrl);
      const savedToken = window.sessionStorage.getItem(TOKEN_STORAGE_KEY) || "";
      if (savedToken) setAuthToken(savedToken);
      const savedGh = window.sessionStorage.getItem(GITHUB_TOKEN_STORAGE_KEY) || "";
      if (savedGh) setGhToken(savedGh);
      void probeBackend(initialUrl);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [apiUrl, probeBackend]);

  const activeApi = serverUrlInput.trim().replace(/\/+$/, "");
  const isAuthenticated = (backendOnline && Boolean(authToken)) || offlineUnlocked;

  const fetchInquiriesList = useCallback(async (baseUrl: string, token: string) => {
    if (!baseUrl || !token) return;
    try {
      const res = await fetch(`${baseUrl}/api/inquiries`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const body = (await res.json()) as { inquiries?: ClubInquiry[] };
        if (Array.isArray(body.inquiries)) setInquiries(body.inquiries);
      }
    } catch {
      // Ignore transient network errors
    }
  }, []);

  useEffect(() => {
    if (!backendOnline || !authToken || !activeApi) return;
    const t = window.setTimeout(() => {
      void fetchInquiriesList(activeApi, authToken);
    }, 0);
    return () => window.clearTimeout(t);
  }, [backendOnline, authToken, activeApi, fetchInquiriesList]);

  const apiRequest = async (path: string, method: string, body?: unknown) => {
    const res = await fetch(`${activeApi}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
    const payload = await res.json().catch(() => ({}));
    if (!res.ok) {
      if (res.status === 401) {
        setAuthToken("");
        window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
      }
      throw new Error(payload?.error || `Request failed (${res.status})`);
    }
    return payload;
  };

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!passcodeInput.trim()) return;
    setBusy(true);
    try {
      const endpoint = authConfigured ? "/api/auth/login" : "/api/auth/setup";
      const result = (await apiRequest(endpoint, "POST", {
        password: passcodeInput.trim(),
      })) as { token: string };
      setAuthToken(result.token);
      setAuthConfigured(true);
      setOfflineUnlocked(false);
      setPasscodeInput("");
      window.sessionStorage.setItem(TOKEN_STORAGE_KEY, result.token);
      await refreshData();
      notify("ok", "Signed in to Oorja Backend API.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = () => {
    setAuthToken("");
    setOfflineUnlocked(false);
    window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    notify("ok", "Signed out of Admin session.");
  };

  const persistSection = async (
    nextBundle: ClubDataBundle,
    endpoint?: string,
    body?: unknown,
    successMessage = "Changes saved cleanly."
  ) => {
    setDraft(nextBundle);
    if (backendOnline && authToken && endpoint) {
      setBusy(true);
      try {
        await apiRequest(endpoint, "PUT", body);
        clearPreviewDraft();
        await refreshData();
        notify("ok", `${successMessage} (Saved to SQLite + club-data.json)`);
      } catch (err) {
        notify("err", err instanceof Error ? err.message : "Save failed");
      } finally {
        setBusy(false);
      }
      return;
    }

    savePreviewDraft(nextBundle);
    notify("ok", `${successMessage} (Saved to Live Browser Preview — Export or Publish to save permanently)`);
  };

  const handleUploadImage = async (
    file: File,
    onDone: (url: string) => void
  ) => {
    setBusy(true);
    try {
      const dataUrl = await readFileAsDataUrl(file);
      if (backendOnline && authToken) {
        const res = (await apiRequest("/api/upload", "POST", {
          filename: file.name.replace(/\.[^.]+$/, ""),
          dataUrl,
        })) as { url: string };
        onDone(res.url);
        notify("ok", "Photo uploaded to backend storage.");
      } else {
        onDone(dataUrl);
        notify("ok", "Photo attached in browser preview.");
      }
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  };

  const handleAddBatch = async () => {
    const name = newBatchName.trim();
    if (!name) return;
    if (draft.batches.some((b) => b.name.toLowerCase() === name.toLowerCase())) {
      notify("err", `Batch "${name}" already exists.`);
      return;
    }
    const created: ClubBatch = {
      id: `batch-${Date.now().toString(36)}`,
      name,
      subtitle: newBatchSubtitle.trim() || `${name} Cohort`,
      status: newBatchStatus.trim() || "Active",
      order: draft.batches.length + 1,
    };
    const nextBatches = [...draft.batches, created];
    setNewBatchName("");
    setNewBatchSubtitle("");
    await persistSection(
      { ...draft, batches: nextBatches },
      "/api/content/batches",
      { batches: nextBatches },
      `Added ${name}`
    );
  };

  const handleSaveBatchList = async () => {
    await persistSection(
      draft,
      "/api/content/batches",
      { batches: draft.batches },
      "Batches updated"
    );
  };

  const handleDeleteBatch = async (id: string) => {
    const nextBatches = draft.batches.filter((b) => b.id !== id);
    await persistSection(
      { ...draft, batches: nextBatches },
      "/api/content/batches",
      { batches: nextBatches },
      "Batch removed"
    );
  };

  const handleSaveMember = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingMember || !editingMember.name.trim()) return;
    const normalized: ClubMemberProfile = {
      ...editingMember,
      name: editingMember.name.trim(),
      initials: editingMember.initials.trim() || makeInitials(editingMember.name),
    };

    const exists = draft.members.some((m) => m.id === normalized.id);
    const nextMembers = exists
      ? draft.members.map((m) => (m.id === normalized.id ? normalized : m))
      : [...draft.members, normalized];

    if (backendOnline && authToken) {
      setBusy(true);
      try {
        if (exists) {
          await apiRequest(
            `/api/content/members/${encodeURIComponent(normalized.id)}`,
            "PUT",
            normalized
          );
        } else {
          await apiRequest("/api/content/members", "POST", normalized);
        }
        clearPreviewDraft();
        await refreshData();
        setEditingMember(null);
        notify("ok", `Saved ${normalized.name} (${normalized.batch}).`);
      } catch (err) {
        notify("err", err instanceof Error ? err.message : "Failed to save member");
      } finally {
        setBusy(false);
      }
      return;
    }

    await persistSection(
      { ...draft, members: nextMembers },
      undefined,
      undefined,
      `Updated ${normalized.name}`
    );
    setEditingMember(null);
  };

  const handleDeleteMember = async (member: ClubMemberProfile) => {
    const nextMembers = draft.members.filter((m) => m.id !== member.id);
    if (backendOnline && authToken) {
      setBusy(true);
      try {
        await apiRequest(
          `/api/content/members/${encodeURIComponent(member.id)}`,
          "DELETE"
        );
        clearPreviewDraft();
        await refreshData();
        notify("ok", `Removed ${member.name}.`);
      } catch (err) {
        notify("err", err instanceof Error ? err.message : "Failed to delete member");
      } finally {
        setBusy(false);
      }
      return;
    }
    await persistSection(
      { ...draft, members: nextMembers },
      undefined,
      undefined,
      `Removed ${member.name}`
    );
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2) + "\n"], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "club-data.json";
    a.click();
    URL.revokeObjectURL(url);
    notify("ok", "Downloaded club-data.json.");
  };

  const handleImportJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as ClubDataBundle;
      if (!parsed?.siteConfig || !Array.isArray(parsed?.members)) {
        throw new Error("Invalid club-data.json format");
      }
      await persistSection(parsed, "/api/content", parsed, "Imported full dataset");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "JSON import failed");
    }
    e.target.value = "";
  };

  const handlePublishGitHub = async () => {
    if (!ghToken.trim()) {
      notify("err", "Enter a GitHub repository token first.");
      return;
    }
    setBusy(true);
    try {
      window.sessionStorage.setItem(GITHUB_TOKEN_STORAGE_KEY, ghToken.trim());
      const result = await publishBundleToGitHub({
        token: ghToken,
        bundle: draft,
      });
      clearPreviewDraft();
      notify(
        "ok",
        `Published to GitHub (${result.commitSha?.slice(0, 7) || "main"}). GitHub Actions will update the live site shortly.`
      );
      setShowPublishPanel(false);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "GitHub publish failed");
    } finally {
      setBusy(false);
    }
  };

  const visibleMembers = draft.members.filter((m) => {
    if (memberBatchFilter !== "All Batches" && m.batch !== memberBatchFilter) {
      return false;
    }
    const q = memberQuery.trim().toLowerCase();
    if (q) {
      const hay = `${m.name} ${m.role} ${m.wing} ${m.batch}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const handleToggleInquiryStatus = async (item: ClubInquiry) => {
    if (!backendOnline || !authToken) return;
    const nextStatus = item.status === "reviewed" ? "new" : "reviewed";
    try {
      const res = (await apiRequest(
        `/api/inquiries/${encodeURIComponent(item.id)}`,
        "PUT",
        { status: nextStatus }
      )) as { inquiry: ClubInquiry };
      setInquiries((prev) => prev.map((x) => (x.id === item.id ? res.inquiry : x)));
      notify("ok", `Marked inquiry from ${item.name} as ${nextStatus}.`);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Failed to update inquiry");
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!backendOnline || !authToken) return;
    try {
      await apiRequest(`/api/inquiries/${encodeURIComponent(id)}`, "DELETE");
      setInquiries((prev) => prev.filter((x) => x.id !== id));
      notify("ok", "Inquiry deleted.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Failed to delete inquiry");
    }
  };

  const handleRotatePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (!backendOnline || !authToken) return;
    setBusy(true);
    try {
      await apiRequest("/api/auth/password", "POST", {
        currentPassword: currentPassInput,
        newPassword: newPassInput,
      });
      setCurrentPassInput("");
      setNewPassInput("");
      notify("ok", "Admin passcode updated cleanly.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not update passcode");
    } finally {
      setBusy(false);
    }
  };

  const unreadInquiriesCount = inquiries.filter((i) => i.status === "new").length;

  return (
    <div className="min-h-screen bg-studio-bright pt-24 pb-16 text-navy sm:pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Navigation & Connection Bar */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-navy/12 bg-white p-5 shadow-xs sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3 py-0.5 font-mono text-[11px] font-bold text-photon">
                <ShieldCheck className="size-3.5 text-phase-y" aria-hidden="true" />
                <span>OORJA ADMIN PANEL</span>
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold",
                  backendOnline
                    ? "border-emerald-600/25 bg-emerald-50 text-emerald-800"
                    : "border-amber-600/25 bg-amber-50 text-amber-800"
                )}
              >
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    backendOnline ? "bg-emerald-600" : "bg-amber-600"
                  )}
                />
                <span>
                  {backendOnline
                    ? "SQLite Backend Online"
                    : checkingServer
                      ? "Waking Backend…"
                      : "Offline / Static Mode"}
                </span>
              </span>
              {source === "preview" ? (
                <span className="rounded-full border border-phase-r/30 bg-phase-r/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#9E1320]">
                  Draft Preview Active
                </span>
              ) : null}
            </div>
            <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
              Content, Batches &amp; Section Manager
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-navy/15 bg-studio-bright px-4 font-mono text-xs font-semibold text-navy transition-colors hover:bg-navy hover:text-photon"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>View Showcase</span>
            </Link>
            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-navy/15 bg-white px-4 font-mono text-xs font-semibold text-slate-ink transition-colors hover:border-phase-r hover:text-phase-r"
              >
                <LogOut className="size-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            ) : null}
          </div>
        </div>

        {/* Toast Feedback */}
        {toast ? (
          <div
            role="status"
            aria-live="polite"
            className={cn(
              "mt-4 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium",
              toast.kind === "ok"
                ? "border-emerald-600/30 bg-emerald-50 text-emerald-900"
                : "border-phase-r/30 bg-red-50 text-[#9E1320]"
            )}
          >
            <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
            <span>{toast.text}</span>
          </div>
        ) : null}

        {/* Auth Gate */}
        {!isAuthenticated ? (
          <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-navy/12 bg-white p-6 shadow-sm sm:p-8">
            <div className="space-y-2 border-b border-navy/10 pb-5">
              <div className="inline-flex size-11 items-center justify-center rounded-xl bg-navy text-phase-y">
                <Lock className="size-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-extrabold text-navy sm:text-2xl">
                {backendOnline
                  ? authConfigured
                    ? "Sign In to Oorja Backend"
                    : "First-Time Admin Passcode Setup"
                  : checkingServer
                    ? "Connecting to Oorja Backend…"
                    : "Connect Backend or Open Draft Workspace"}
              </h2>
              <p className="text-sm text-slate-ink">
                {backendOnline
                  ? authConfigured
                    ? "Enter your club admin passcode to update sections, batches, members, and photos live in SQLite."
                    : "No admin passcode exists yet. Choose a passcode (min 6 characters) to initialize your backend server."
                  : checkingServer
                    ? "Reaching the SQLite API server (Render free-tier wakeups can take 20–40 seconds)…"
                    : "Start the Node backend locally (`npm run backend`), enter a deployed backend URL, or open Offline Draft Mode to edit & publish/export JSON."}
              </p>
            </div>

            <div className="mt-5 space-y-5">
              {/* Backend URL selector */}
              <div className="space-y-1.5">
                <label className="block font-mono text-xs font-semibold text-slate-ink">
                  BACKEND API URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={serverUrlInput}
                    onChange={(e) => setServerUrlInput(e.target.value)}
                    placeholder="http://localhost:4000"
                    className="min-h-10 flex-1 rounded-xl border border-navy/18 bg-studio-bright px-3.5 font-mono text-xs text-navy focus:border-navy focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={checkingServer}
                    onClick={() => void probeBackend(serverUrlInput)}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-navy/18 bg-white px-3.5 font-mono text-xs font-semibold text-navy hover:bg-navy hover:text-photon"
                  >
                    <Server className="size-3.5" aria-hidden="true" />
                    <span>{checkingServer ? "Checking..." : "Connect"}</span>
                  </button>
                </div>
              </div>

              {backendOnline ? (
                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="admin-passcode"
                      className="block font-mono text-xs font-semibold text-slate-ink"
                    >
                      {authConfigured ? "ADMIN PASSCODE" : "CREATE ADMIN PASSCODE"}
                    </label>
                    <input
                      id="admin-passcode"
                      type="password"
                      required
                      minLength={6}
                      value={passcodeInput}
                      onChange={(e) => setPasscodeInput(e.target.value)}
                      placeholder="Enter passcode..."
                      className="min-h-11 w-full rounded-xl border border-navy/18 bg-white px-4 text-sm text-navy focus:border-navy focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-full bg-navy px-6 text-sm font-bold text-photon transition-colors hover:bg-phase-b disabled:opacity-60"
                  >
                    {authConfigured ? "Unlock Admin Panel" : "Initialize & Sign In"}
                  </button>
                </form>
              ) : (
                <div className="rounded-xl border border-dashed border-navy/20 bg-studio-bright p-4 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-ink">
                    {checkingServer ? (
                      <>
                        Checking <code>{activeApi || "localhost:4000"}</code>… If it is spinning up from sleep, the passcode login will appear automatically in a few seconds.
                      </>
                    ) : (
                      <>
                        No Node backend server detected at <code>{activeApi || "localhost:4000"}</code>.
                        You can still edit every section, save a local preview draft, download{" "}
                        <code>club-data.json</code>, or publish straight to GitHub Pages.
                      </>
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setOfflineUnlocked(true)}
                    className="inline-flex min-h-10 w-full cursor-pointer items-center justify-center rounded-full bg-navy px-5 text-xs font-bold text-photon hover:bg-phase-b"
                  >
                    Open Draft &amp; GitHub Publish Workspace
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            {/* Workspace Actions Bar + Navigation Tabs */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-navy/12 bg-white p-3 sm:p-4 lg:flex-row lg:items-center">
              <div
                role="tablist"
                aria-label="Admin sections"
                className="flex flex-wrap gap-1.5"
              >
                {(
                  [
                    { id: "batches-members", label: "Batches & Members" },
                    { id: "site", label: "Club & Connect Info" },
                    { id: "achievements", label: "Achievements" },
                    { id: "magazine", label: "Club Magazine" },
                    { id: "mentors", label: "Faculty Mentors" },
                    {
                      id: "inquiries",
                      label:
                        unreadInquiriesCount > 0
                          ? `Inbox (${unreadInquiriesCount})`
                          : "Inbox",
                    },
                    { id: "security", label: "Server & Security" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "min-h-9 cursor-pointer rounded-xl px-3.5 font-mono text-xs font-semibold transition-colors",
                      activeTab === tab.id
                        ? "bg-navy text-photon"
                        : "bg-studio-bright text-slate-ink hover:bg-navy/10 hover:text-navy"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {source === "preview" ? (
                  <button
                    type="button"
                    onClick={clearPreviewDraft}
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-phase-r/30 bg-red-50 px-3 font-mono text-xs font-semibold text-[#9E1320]"
                  >
                    <RefreshCw className="size-3.5" aria-hidden="true" />
                    <span>Discard Draft</span>
                  </button>
                ) : null}

                <label className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-navy/15 bg-studio-bright px-3 font-mono text-xs font-semibold text-navy hover:bg-navy/10">
                  <Upload className="size-3.5" aria-hidden="true" />
                  <span>Import JSON</span>
                  <input
                    type="file"
                    accept="application/json"
                    className="sr-only"
                    onChange={(e) => void handleImportJson(e)}
                  />
                </label>

                <button
                  type="button"
                  onClick={handleDownloadJson}
                  className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-navy/15 bg-studio-bright px-3 font-mono text-xs font-semibold text-navy hover:bg-navy/10"
                >
                  <Download className="size-3.5" aria-hidden="true" />
                  <span>Export JSON</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowPublishPanel((p) => !p)}
                  className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-phase-y px-3.5 font-mono text-xs font-bold text-navy hover:bg-[#e5b000]"
                >
                  <CloudUpload className="size-3.5" aria-hidden="true" />
                  <span>Publish GitHub</span>
                </button>
              </div>
            </div>

            {/* Direct GitHub Publish Panel */}
            {showPublishPanel ? (
              <div className="rounded-2xl border border-navy/15 bg-white p-5 shadow-sm space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-extrabold text-navy">
                    Publish Updates Directly to Live GitHub Pages
                  </h2>
                  <a
                    href={`${draft.siteConfig.clubRepoUrl}/actions`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-phase-b hover:underline"
                  >
                    <span>View Actions</span>
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                </div>
                <p className="text-xs text-slate-ink">
                  Commits your current club JSON cleanly to{" "}
                  <code>public/data/club-data.json</code> on <code>main</code> so GitHub
                  Pages updates for every visitor worldwide.
                </p>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="password"
                    value={ghToken}
                    onChange={(e) => setGhToken(e.target.value)}
                    placeholder="GitHub Fine-Grained Token (Contents: Read & Write)"
                    className="min-h-10 flex-1 rounded-xl border border-navy/18 bg-studio-bright px-3.5 font-mono text-xs text-navy focus:border-navy focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handlePublishGitHub()}
                    className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-navy px-5 font-mono text-xs font-bold text-photon hover:bg-phase-b disabled:opacity-60"
                  >
                    <CloudUpload className="size-3.5" aria-hidden="true" />
                    <span>{busy ? "Publishing..." : "Push to Main"}</span>
                  </button>
                </div>
              </div>
            ) : null}

            {/* TAB 1: BATCHES & MEMBERS */}
            {activeTab === "batches-members" ? (
              <div className="space-y-6">
                {/* Batch Management */}
                <section className="rounded-2xl border border-navy/12 bg-white p-5 shadow-xs space-y-4 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Layers className="size-5 text-phase-b" aria-hidden="true" />
                      <h2 className="font-display text-xl font-extrabold text-navy">
                        Manage Batches ({draft.batches.length})
                      </h2>
                    </div>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void handleSaveBatchList()}
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-4 font-mono text-xs font-bold text-photon hover:bg-phase-b"
                    >
                      <Save className="size-3.5" aria-hidden="true" />
                      <span>Save Batch Order &amp; Info</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {draft.batches.map((batch, idx) => (
                      <div
                        key={batch.id}
                        className="rounded-xl border border-navy/12 bg-studio-bright p-3.5 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <input
                            type="text"
                            value={batch.name}
                            aria-label="Batch name"
                            onChange={(e) => {
                              const nextName = e.target.value;
                              const prevName = batch.name;
                              setDraft((prev) => ({
                                ...prev,
                                batches: prev.batches.map((b, i) =>
                                  i === idx ? { ...b, name: nextName } : b
                                ),
                                members: prev.members.map((m) =>
                                  m.batch === prevName ? { ...m, batch: nextName } : m
                                ),
                              }));
                            }}
                            className="min-h-8 w-36 rounded-lg border border-navy/15 bg-white px-2.5 font-display text-sm font-bold text-navy"
                          />
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={batch.status}
                              aria-label="Batch status"
                              onChange={(e) =>
                                setDraft((prev) => ({
                                  ...prev,
                                  batches: prev.batches.map((b, i) =>
                                    i === idx ? { ...b, status: e.target.value } : b
                                  ),
                                }))
                              }
                              className="min-h-8 w-28 rounded-lg border border-navy/15 bg-white px-2 font-mono text-[11px] text-navy"
                            />
                            <button
                              type="button"
                              onClick={() => void handleDeleteBatch(batch.id)}
                              aria-label={`Remove ${batch.name}`}
                              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-navy/12 bg-white text-slate-ink hover:border-phase-r hover:text-phase-r"
                            >
                              <Trash2 className="size-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                        <input
                          type="text"
                          value={batch.subtitle}
                          aria-label="Batch subtitle"
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              batches: prev.batches.map((b, i) =>
                                i === idx ? { ...b, subtitle: e.target.value } : b
                              ),
                            }))
                          }
                          placeholder="Batch subtitle..."
                          className="min-h-8 w-full rounded-lg border border-navy/15 bg-white px-2.5 text-xs text-slate-ink"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Quick Add Batch */}
                  <div className="grid grid-cols-1 gap-2 border-t border-navy/10 pt-4 sm:grid-cols-12">
                    <input
                      type="text"
                      value={newBatchName}
                      onChange={(e) => setNewBatchName(e.target.value)}
                      placeholder="New batch (e.g. Batch 2K27)"
                      className="min-h-9 rounded-lg border border-navy/15 bg-studio-bright px-3 text-xs text-navy sm:col-span-3"
                    />
                    <input
                      type="text"
                      value={newBatchSubtitle}
                      onChange={(e) => setNewBatchSubtitle(e.target.value)}
                      placeholder="Subtitle (e.g. Incoming Cohort)"
                      className="min-h-9 rounded-lg border border-navy/15 bg-studio-bright px-3 text-xs text-navy sm:col-span-5"
                    />
                    <input
                      type="text"
                      value={newBatchStatus}
                      onChange={(e) => setNewBatchStatus(e.target.value)}
                      placeholder="Status"
                      className="min-h-9 rounded-lg border border-navy/15 bg-studio-bright px-3 text-xs text-navy sm:col-span-2"
                    />
                    <button
                      type="button"
                      onClick={() => void handleAddBatch()}
                      className="inline-flex min-h-9 cursor-pointer items-center justify-center gap-1 rounded-lg bg-phase-b px-3 font-mono text-xs font-bold text-photon hover:bg-navy sm:col-span-2"
                    >
                      <Plus className="size-3.5" aria-hidden="true" />
                      <span>Add Batch</span>
                    </button>
                  </div>
                </section>

                {/* Member Roster + Editor */}
                <section className="rounded-2xl border border-navy/12 bg-white p-5 shadow-xs space-y-5 sm:p-6">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-2">
                      <Users className="size-5 text-phase-r" aria-hidden="true" />
                      <h2 className="font-display text-xl font-extrabold text-navy">
                        Batch-Wise Members &amp; Core Team ({visibleMembers.length})
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <div className="relative">
                        <Search
                          className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-slate-ink"
                          aria-hidden="true"
                        />
                        <input
                          type="search"
                          value={memberQuery}
                          onChange={(e) => setMemberQuery(e.target.value)}
                          placeholder="Search member..."
                          aria-label="Search roster members"
                          className="min-h-9 w-40 rounded-xl border border-navy/15 bg-studio-bright pl-8 pr-2.5 text-xs text-navy"
                        />
                      </div>

                      <select
                        value={memberBatchFilter}
                        onChange={(e) => setMemberBatchFilter(e.target.value)}
                        aria-label="Filter roster by batch"
                        className="min-h-9 rounded-xl border border-navy/15 bg-studio-bright px-3 font-mono text-xs font-semibold text-navy"
                      >
                        <option value="All Batches">All Batches ({draft.members.length})</option>
                        {draft.batches.map((b) => (
                          <option key={b.id} value={b.name}>
                            {b.name} (
                            {draft.members.filter((m) => m.batch === b.name).length})
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() =>
                          setEditingMember({
                            id: `mem-${Date.now().toString(36)}`,
                            name: "",
                            initials: "",
                            role: "Member",
                            wing: "Technical & Innovation",
                            batch:
                              memberBatchFilter !== "All Batches"
                                ? memberBatchFilter
                                : draft.batches[0]?.name || "Batch 2K25",
                            detail: "",
                            handle: "@oorjaclub.bitp",
                            accent: "blue",
                            tier: "member",
                          })
                        }
                        className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-4 font-mono text-xs font-bold text-photon hover:bg-phase-r"
                      >
                        <Plus className="size-3.5" aria-hidden="true" />
                        <span>Add Member</span>
                      </button>
                    </div>
                  </div>

                  {/* Inline Member Create/Edit Form */}
                  {editingMember ? (
                    <form
                      onSubmit={handleSaveMember}
                      className="rounded-xl border border-navy/20 bg-studio-bright p-4 space-y-4 sm:p-5"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-display text-base font-extrabold text-navy">
                          {draft.members.some((m) => m.id === editingMember.id)
                            ? `Edit Member: ${editingMember.name}`
                            : "Add New Member / Core Leader"}
                        </h3>
                        <button
                          type="button"
                          onClick={() => setEditingMember(null)}
                          className="font-mono text-xs text-slate-ink hover:text-phase-r"
                        >
                          Cancel
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        <input
                          required
                          type="text"
                          value={editingMember.name}
                          onChange={(e) =>
                            setEditingMember({ ...editingMember, name: e.target.value })
                          }
                          placeholder="Full Name"
                          className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-sm text-navy"
                        />
                        <input
                          required
                          type="text"
                          value={editingMember.role}
                          onChange={(e) =>
                            setEditingMember({ ...editingMember, role: e.target.value })
                          }
                          placeholder="Role (e.g. President, Coordinator)"
                          className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-sm text-navy"
                        />
                        <select
                          value={editingMember.batch}
                          onChange={(e) =>
                            setEditingMember({ ...editingMember, batch: e.target.value })
                          }
                          className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-sm text-navy"
                        >
                          {draft.batches.map((b) => (
                            <option key={b.id} value={b.name}>
                              {b.name}
                            </option>
                          ))}
                        </select>
                        <select
                          value={editingMember.wing}
                          onChange={(e) =>
                            setEditingMember({
                              ...editingMember,
                              wing: e.target.value as ClubWingName,
                            })
                          }
                          className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-sm text-navy"
                        >
                          {CLUB_WINGS_LIST.map((w) => (
                            <option key={w} value={w}>
                              {w}
                            </option>
                          ))}
                        </select>
                        <select
                          value={editingMember.tier}
                          onChange={(e) =>
                            setEditingMember({
                              ...editingMember,
                              tier: e.target.value as "core" | "member",
                            })
                          }
                          className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-sm text-navy"
                        >
                          <option value="member">Wing Member (Directory)</option>
                          <option value="core">Core Team + Batch Directory</option>
                        </select>
                        <select
                          value={editingMember.accent}
                          onChange={(e) =>
                            setEditingMember({
                              ...editingMember,
                              accent: e.target.value as "red" | "gold" | "blue",
                            })
                          }
                          className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-sm text-navy"
                        >
                          <option value="blue">Cobalt Blue Accent</option>
                          <option value="red">Crimson Red Accent</option>
                          <option value="gold">Amber Gold Accent</option>
                        </select>
                        <input
                          type="text"
                          value={editingMember.handle}
                          onChange={(e) =>
                            setEditingMember({ ...editingMember, handle: e.target.value })
                          }
                          placeholder="Handle or Wing Track"
                          className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-sm text-navy"
                        />
                        <input
                          type="text"
                          value={editingMember.photoSrc || ""}
                          onChange={(e) =>
                            setEditingMember({ ...editingMember, photoSrc: e.target.value })
                          }
                          placeholder="Photo URL (or upload below)"
                          className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-sm text-navy sm:col-span-2"
                        />
                      </div>

                      <textarea
                        rows={2}
                        value={editingMember.detail}
                        onChange={(e) =>
                          setEditingMember({ ...editingMember, detail: e.target.value })
                        }
                        placeholder="Short bio / responsibilities..."
                        className="w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-sm text-navy"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <label className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg border border-navy/15 bg-white px-3 font-mono text-xs font-semibold text-navy hover:bg-navy/5">
                          <Upload className="size-3.5" aria-hidden="true" />
                          <span>Upload Member Photo</span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            className="sr-only"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                void handleUploadImage(file, (url) =>
                                  setEditingMember((prev) =>
                                    prev ? { ...prev, photoSrc: url } : prev
                                  )
                                );
                              }
                            }}
                          />
                        </label>

                        <button
                          type="submit"
                          disabled={busy}
                          className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-navy px-6 font-mono text-xs font-bold text-photon hover:bg-phase-b disabled:opacity-60"
                        >
                          <Save className="size-3.5" aria-hidden="true" />
                          <span>Save Member</span>
                        </button>
                      </div>
                    </form>
                  ) : null}

                  <div className="divide-y divide-navy/10 rounded-xl border border-navy/12">
                    {visibleMembers.map((member) => {
                      const img = resolveAssetUrl(member.photoSrc, activeApi);
                      return (
                        <div
                          key={member.id}
                          className="flex flex-col justify-between gap-3 p-3.5 sm:flex-row sm:items-center"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="size-11 shrink-0 overflow-hidden rounded-lg bg-studio-bright flex items-center justify-center font-mono text-xs font-bold text-navy border border-navy/10">
                              {img ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={img}
                                  alt={member.name}
                                  className="size-full object-cover"
                                />
                              ) : (
                                member.initials
                              )}
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="truncate font-display text-sm font-bold text-navy">
                                  {member.name}
                                </p>
                                <span className="rounded bg-navy px-1.5 py-0.5 font-mono text-[10px] font-bold text-photon">
                                  {member.batch}
                                </span>
                                {member.tier === "core" ? (
                                  <span className="rounded bg-phase-r/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#9E1320]">
                                    CORE
                                  </span>
                                ) : null}
                              </div>
                              <p className="truncate font-mono text-[11px] text-slate-ink">
                                {member.role} · {member.wing}
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingMember(member)}
                              className="min-h-8 cursor-pointer rounded-lg border border-navy/15 px-3 font-mono text-xs font-semibold text-navy hover:bg-navy hover:text-photon"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDeleteMember(member)}
                              aria-label={`Delete ${member.name}`}
                              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-navy/15 text-slate-ink hover:border-phase-r hover:text-phase-r"
                            >
                              <Trash2 className="size-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            ) : null}

            {/* TAB 2: CLUB & CONNECT INFO */}
            {activeTab === "site" ? (
              <section className="rounded-2xl border border-navy/12 bg-white p-5 shadow-xs space-y-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-xl font-extrabold text-navy">
                    Hero, Campus &amp; Connect Info
                  </h2>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      void persistSection(
                        draft,
                        "/api/content/site",
                        draft.siteConfig,
                        "Site info updated"
                      )
                    }
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-4 font-mono text-xs font-bold text-photon hover:bg-phase-b"
                  >
                    <Save className="size-3.5" aria-hidden="true" />
                    <span>Save Info</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {(
                    [
                      ["clubName", "Club Name"],
                      ["formalName", "Formal Name"],
                      ["motto", "Motto"],
                      ["tagline", "Tagline"],
                      ["institute", "Institute Label"],
                      ["email", "Contact Email"],
                      ["instagramHandle", "Instagram Handle"],
                      ["instagramUrl", "Instagram URL"],
                      ["bitPatnaUrl", "Campus URL"],
                      ["address", "Campus Address"],
                    ] as const
                  ).map(([field, label]) => (
                    <div key={field} className="space-y-1">
                      <label className="block font-mono text-[11px] font-semibold text-slate-ink">
                        {label.toUpperCase()}
                      </label>
                      <input
                        type="text"
                        value={draft.siteConfig[field]}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            siteConfig: { ...prev.siteConfig, [field]: e.target.value },
                          }))
                        }
                        className="min-h-10 w-full rounded-xl border border-navy/15 bg-studio-bright px-3 text-sm text-navy"
                      />
                    </div>
                  ))}
                  <div className="space-y-1 sm:col-span-2">
                    <label className="block font-mono text-[11px] font-semibold text-slate-ink">
                      HERO INTRO BIO
                    </label>
                    <textarea
                      rows={2}
                      value={draft.siteConfig.bio}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          siteConfig: { ...prev.siteConfig, bio: e.target.value },
                        }))
                      }
                      className="w-full rounded-xl border border-navy/15 bg-studio-bright px-3 py-2 text-sm text-navy"
                    />
                  </div>
                </div>
              </section>
            ) : null}

            {/* TAB 3: ACHIEVEMENTS */}
            {activeTab === "achievements" ? (
              <section className="rounded-2xl border border-navy/12 bg-white p-5 shadow-xs space-y-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-extrabold text-navy">
                    Achievements &amp; Milestones ({draft.achievements.length})
                  </h2>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          achievements: [
                            ...prev.achievements,
                            {
                              id: `ach-${Date.now().toString(36)}`,
                              tag: `MILESTONE ${String(prev.achievements.length + 1).padStart(2, "0")}`,
                              dateBadge: "NEW MILESTONE",
                              title: "New Club Achievement",
                              summary: "Describe the milestone or campus award.",
                              metric: "BIT Patna Highlight",
                              tone: "gold",
                            } satisfies AchievementItem,
                          ],
                        }))
                      }
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-xl border border-navy/15 bg-studio-bright px-3 font-mono text-xs font-semibold text-navy"
                    >
                      <Plus className="size-3.5" aria-hidden="true" />
                      <span>Add Milestone</span>
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        void persistSection(
                          draft,
                          "/api/content/achievements",
                          { achievements: draft.achievements },
                          "Achievements updated"
                        )
                      }
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-4 font-mono text-xs font-bold text-photon hover:bg-phase-b"
                    >
                      <Save className="size-3.5" aria-hidden="true" />
                      <span>Save Achievements</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  {draft.achievements.map((item, idx) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-navy/12 bg-studio-bright p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <input
                            type="text"
                            value={item.tag}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                achievements: prev.achievements.map((a, i) =>
                                  i === idx ? { ...a, tag: e.target.value } : a
                                ),
                              }))
                            }
                            className="min-h-8 w-36 rounded-lg border border-navy/15 bg-white px-2.5 font-mono text-xs font-bold text-navy"
                          />
                          <input
                            type="text"
                            value={item.dateBadge}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                achievements: prev.achievements.map((a, i) =>
                                  i === idx ? { ...a, dateBadge: e.target.value } : a
                                ),
                              }))
                            }
                            className="min-h-8 w-36 rounded-lg border border-navy/15 bg-white px-2.5 font-mono text-xs text-navy"
                          />
                          <label className="inline-flex items-center gap-1.5 font-mono text-xs text-navy">
                            <input
                              type="checkbox"
                              checked={Boolean(item.featured)}
                              onChange={(e) =>
                                setDraft((prev) => ({
                                  ...prev,
                                  achievements: prev.achievements.map((a, i) => ({
                                    ...a,
                                    featured: i === idx ? e.target.checked : false,
                                  })),
                                }))
                              }
                            />
                            <span>Featured Spotlight</span>
                          </label>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              achievements: prev.achievements.filter((_, i) => i !== idx),
                            }))
                          }
                          aria-label="Remove achievement"
                          className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-navy/15 bg-white text-slate-ink hover:text-phase-r"
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              achievements: prev.achievements.map((a, i) =>
                                i === idx ? { ...a, title: e.target.value } : a
                              ),
                            }))
                          }
                          placeholder="Achievement title"
                          className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-sm font-semibold text-navy"
                        />
                        <input
                          type="text"
                          value={item.metric}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              achievements: prev.achievements.map((a, i) =>
                                i === idx ? { ...a, metric: e.target.value } : a
                              ),
                            }))
                          }
                          placeholder="Metric / Footer caption"
                          className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-sm text-navy"
                        />
                      </div>

                      <textarea
                        rows={2}
                        value={item.summary}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            achievements: prev.achievements.map((a, i) =>
                              i === idx ? { ...a, summary: e.target.value } : a
                            ),
                          }))
                        }
                        className="w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-xs text-slate-ink"
                      />
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {/* TAB 4: CLUB MAGAZINE */}
            {activeTab === "magazine" ? (
              <section className="rounded-2xl border border-navy/12 bg-white p-5 shadow-xs space-y-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-extrabold text-navy">
                    SPARK Magazine Edition &amp; Highlights
                  </h2>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      void persistSection(
                        draft,
                        "/api/content/magazine",
                        draft.magazine,
                        "Magazine updated"
                      )
                    }
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-4 font-mono text-xs font-bold text-photon hover:bg-phase-b"
                  >
                    <Save className="size-3.5" aria-hidden="true" />
                    <span>Save Magazine</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(
                    [
                      ["title", "Issue Title"],
                      ["subtitle", "Subtitle"],
                      ["launchDate", "Launch Date"],
                      ["venue", "Launch Venue"],
                      ["coverImage", "Cover Artwork Path / URL"],
                      ["ctaEmailSubject", "Email Subject"],
                    ] as const
                  ).map(([field, label]) => (
                    <div key={field} className="space-y-1">
                      <label className="block font-mono text-[11px] font-semibold text-slate-ink">
                        {label.toUpperCase()}
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={draft.magazine.edition[field]}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              magazine: {
                                ...prev.magazine,
                                edition: {
                                  ...prev.magazine.edition,
                                  [field]: e.target.value,
                                },
                              },
                            }))
                          }
                          className="min-h-9 flex-1 rounded-lg border border-navy/15 bg-studio-bright px-3 text-sm text-navy"
                        />
                        {field === "coverImage" ? (
                          <label className="inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-navy/15 bg-white px-3 font-mono text-xs font-semibold text-navy hover:bg-navy/5">
                            <Upload className="size-3.5" aria-hidden="true" />
                            <span>Upload</span>
                            <input
                              type="file"
                              accept="image/png,image/jpeg,image/webp"
                              className="sr-only"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  void handleUploadImage(file, (url) =>
                                    setDraft((prev) => ({
                                      ...prev,
                                      magazine: {
                                        ...prev.magazine,
                                        edition: {
                                          ...prev.magazine.edition,
                                          coverImage: url,
                                        },
                                      },
                                    }))
                                  );
                                }
                              }}
                            />
                          </label>
                        ) : null}
                      </div>
                    </div>
                  ))}
                  <div className="space-y-1 sm:col-span-2">
                    <label className="block font-mono text-[11px] font-semibold text-slate-ink">
                      EDITION DESCRIPTION
                    </label>
                    <textarea
                      rows={2}
                      value={draft.magazine.edition.description}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          magazine: {
                            ...prev.magazine,
                            edition: {
                              ...prev.magazine.edition,
                              description: e.target.value,
                            },
                          },
                        }))
                      }
                      className="w-full rounded-lg border border-navy/15 bg-studio-bright px-3 py-2 text-sm text-navy"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-navy/10 pt-4">
                  <h3 className="font-display text-base font-extrabold text-navy">
                    Featured Article Slots ({draft.magazine.highlights.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        magazine: {
                          ...prev.magazine,
                          highlights: [
                            ...prev.magazine.highlights,
                            {
                              id: `mag-${Date.now().toString(36)}`,
                              tag: `FEATURE ${String(prev.magazine.highlights.length + 1).padStart(2, "0")}`,
                              badge: "NEW ARTICLE",
                              title: "Article Title",
                              summary: "Brief article summary.",
                              meta: "Author · Column",
                            } satisfies MagazineHighlight,
                          ],
                        },
                      }))
                    }
                    className="inline-flex min-h-8 cursor-pointer items-center gap-1 rounded-lg border border-navy/15 bg-studio-bright px-3 font-mono text-xs font-semibold text-navy"
                  >
                    <Plus className="size-3.5" aria-hidden="true" />
                    <span>Add Article</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {draft.magazine.highlights.map((h, idx) => (
                    <div
                      key={h.id}
                      className="rounded-xl border border-navy/12 bg-studio-bright p-4 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-2">
                          <input
                            type="text"
                            value={h.tag}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                magazine: {
                                  ...prev.magazine,
                                  highlights: prev.magazine.highlights.map((x, i) =>
                                    i === idx ? { ...x, tag: e.target.value } : x
                                  ),
                                },
                              }))
                            }
                            className="min-h-8 w-32 rounded-lg border border-navy/15 bg-white px-2.5 font-mono text-xs font-bold text-navy"
                          />
                          <input
                            type="text"
                            value={h.badge}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                magazine: {
                                  ...prev.magazine,
                                  highlights: prev.magazine.highlights.map((x, i) =>
                                    i === idx ? { ...x, badge: e.target.value } : x
                                  ),
                                },
                              }))
                            }
                            className="min-h-8 w-36 rounded-lg border border-navy/15 bg-white px-2.5 font-mono text-xs text-navy"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              magazine: {
                                ...prev.magazine,
                                highlights: prev.magazine.highlights.filter(
                                  (_, i) => i !== idx
                                ),
                              },
                            }))
                          }
                          aria-label="Remove highlight"
                          className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-navy/15 bg-white text-slate-ink hover:text-phase-r"
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <input
                          type="text"
                          value={h.title}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              magazine: {
                                ...prev.magazine,
                                highlights: prev.magazine.highlights.map((x, i) =>
                                  i === idx ? { ...x, title: e.target.value } : x
                                ),
                              },
                            }))
                          }
                          className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-sm font-semibold text-navy"
                        />
                        <input
                          type="text"
                          value={h.meta}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              magazine: {
                                ...prev.magazine,
                                highlights: prev.magazine.highlights.map((x, i) =>
                                  i === idx ? { ...x, meta: e.target.value } : x
                                ),
                              },
                            }))
                          }
                          className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-sm text-navy"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={h.summary}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            magazine: {
                              ...prev.magazine,
                              highlights: prev.magazine.highlights.map((x, i) =>
                                i === idx ? { ...x, summary: e.target.value } : x
                              ),
                            },
                          }))
                        }
                        className="w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-xs text-slate-ink"
                      />
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {/* TAB 5: FACULTY MENTORS */}
            {activeTab === "mentors" ? (
              <section className="rounded-2xl border border-navy/12 bg-white p-5 shadow-xs space-y-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-extrabold text-navy">
                    Faculty Mentors ({draft.mentors.length})
                  </h2>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          mentors: [
                            ...prev.mentors,
                            {
                              id: `mentor-${Date.now().toString(36)}`,
                              name: "New Faculty Mentor",
                              role: "Faculty Mentor",
                              detail: "BIT Mesra Patna",
                            } satisfies ClubMentorProfile,
                          ],
                        }))
                      }
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-xl border border-navy/15 bg-studio-bright px-3 font-mono text-xs font-semibold text-navy"
                    >
                      <Plus className="size-3.5" aria-hidden="true" />
                      <span>Add Mentor</span>
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        void persistSection(
                          draft,
                          "/api/content/mentors",
                          { mentors: draft.mentors },
                          "Mentors updated"
                        )
                      }
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-4 font-mono text-xs font-bold text-photon hover:bg-phase-b"
                    >
                      <Save className="size-3.5" aria-hidden="true" />
                      <span>Save Mentors</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {draft.mentors.map((mentor, idx) => (
                    <div
                      key={mentor.id}
                      className="grid grid-cols-1 items-center gap-2.5 rounded-xl border border-navy/12 bg-studio-bright p-3.5 sm:grid-cols-12"
                    >
                      <input
                        type="text"
                        value={mentor.name}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            mentors: prev.mentors.map((m, i) =>
                              i === idx ? { ...m, name: e.target.value } : m
                            ),
                          }))
                        }
                        className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-sm font-semibold text-navy sm:col-span-4"
                      />
                      <input
                        type="text"
                        value={mentor.role}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            mentors: prev.mentors.map((m, i) =>
                              i === idx ? { ...m, role: e.target.value } : m
                            ),
                          }))
                        }
                        className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-xs text-navy sm:col-span-3"
                      />
                      <input
                        type="text"
                        value={mentor.detail}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            mentors: prev.mentors.map((m, i) =>
                              i === idx ? { ...m, detail: e.target.value } : m
                            ),
                          }))
                        }
                        className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-xs text-slate-ink sm:col-span-4"
                      />
                      <div className="flex justify-end sm:col-span-1">
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              mentors: prev.mentors.filter((_, i) => i !== idx),
                            }))
                          }
                          aria-label="Remove mentor"
                          className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border border-navy/15 bg-white text-slate-ink hover:text-phase-r"
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {/* TAB 6: VISITOR INQUIRIES INBOX */}
            {activeTab === "inquiries" ? (
              <section className="rounded-2xl border border-navy/12 bg-white p-5 shadow-xs space-y-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Inbox className="size-5 text-phase-b" aria-hidden="true" />
                    <h2 className="font-display text-xl font-extrabold text-navy">
                      Visitor Inquiries Inbox ({inquiries.length})
                    </h2>
                  </div>
                  {backendOnline && authToken ? (
                    <button
                      type="button"
                      onClick={() => void fetchInquiriesList(activeApi, authToken)}
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-navy/15 bg-studio-bright px-3 font-mono text-xs font-semibold text-navy hover:bg-navy/10"
                    >
                      <RefreshCw className="size-3.5" aria-hidden="true" />
                      <span>Refresh Inbox</span>
                    </button>
                  ) : null}
                </div>

                {!backendOnline || !authToken ? (
                  <div className="rounded-xl border border-dashed border-navy/20 bg-studio-bright p-6 text-center">
                    <p className="font-mono text-xs text-slate-ink">
                      Connect and sign in to your Render/local Node Backend API to receive and
                      review visitor submissions from the Connect form.
                    </p>
                  </div>
                ) : inquiries.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-navy/20 bg-studio-bright p-6 text-center">
                    <p className="font-mono text-xs text-slate-ink">
                      No inquiries submitted yet.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="rounded-xl border border-navy/12 bg-studio-bright p-4 space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display text-sm font-extrabold text-navy">
                              {inq.name}
                            </span>
                            <span className="rounded bg-navy px-2 py-0.5 font-mono text-[10px] font-bold text-photon">
                              {inq.topic}
                            </span>
                            {inq.batch ? (
                              <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-ink border border-navy/10">
                                {inq.batch}
                              </span>
                            ) : null}
                            <span
                              className={cn(
                                "rounded-full px-2 py-0.5 font-mono text-[10px] font-bold",
                                inq.status === "new"
                                  ? "bg-phase-y text-navy"
                                  : "bg-emerald-100 text-emerald-800"
                              )}
                            >
                              {inq.status.toUpperCase()}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => void handleToggleInquiryStatus(inq)}
                              className="min-h-8 cursor-pointer rounded-lg border border-navy/15 bg-white px-2.5 font-mono text-[11px] font-semibold text-navy hover:bg-navy hover:text-photon"
                            >
                              {inq.status === "new" ? "Mark Reviewed" : "Reopen"}
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDeleteInquiry(inq.id)}
                              aria-label={`Delete inquiry from ${inq.name}`}
                              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-navy/15 bg-white text-slate-ink hover:text-phase-r"
                            >
                              <Trash2 className="size-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                        <p className="font-mono text-xs text-phase-b">
                          Contact: {inq.contact} · {new Date(inq.createdAt).toLocaleString()}
                        </p>
                        <p className="text-sm text-navy">{inq.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ) : null}

            {/* TAB 7: SERVER CONNECTION & SECURITY */}
            {activeTab === "security" ? (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <section className="rounded-2xl border border-navy/12 bg-white p-5 shadow-xs space-y-4 sm:p-6">
                  <div className="flex items-center gap-2">
                    <Server className="size-5 text-phase-b" aria-hidden="true" />
                    <h2 className="font-display text-lg font-extrabold text-navy">
                      Backend API Connection (Render / Local)
                    </h2>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-ink">
                    Configure where the frontend loads live data and submits Admin edits. For
                    production Vercel builds, set <code>NEXT_PUBLIC_API_URL</code> to your Render
                    service URL.
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={serverUrlInput}
                      onChange={(e) => setServerUrlInput(e.target.value)}
                      placeholder="https://oorja-club-api.onrender.com"
                      className="min-h-10 flex-1 rounded-xl border border-navy/15 bg-studio-bright px-3 font-mono text-xs text-navy"
                    />
                    <button
                      type="button"
                      disabled={checkingServer}
                      onClick={() => void probeBackend(serverUrlInput)}
                      className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-4 font-mono text-xs font-bold text-photon hover:bg-phase-b"
                    >
                      <span>{checkingServer ? "Checking..." : "Test & Save"}</span>
                    </button>
                  </div>
                </section>

                <section className="rounded-2xl border border-navy/12 bg-white p-5 shadow-xs space-y-4 sm:p-6">
                  <div className="flex items-center gap-2">
                    <KeyRound className="size-5 text-phase-r" aria-hidden="true" />
                    <h2 className="font-display text-lg font-extrabold text-navy">
                      Rotate Admin Passcode
                    </h2>
                  </div>
                  {backendOnline && authToken ? (
                    <form onSubmit={handleRotatePassword} className="space-y-3">
                      <input
                        type="password"
                        required
                        value={currentPassInput}
                        onChange={(e) => setCurrentPassInput(e.target.value)}
                        placeholder="Current passcode"
                        className="min-h-10 w-full rounded-xl border border-navy/15 bg-studio-bright px-3 text-sm text-navy"
                      />
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={newPassInput}
                        onChange={(e) => setNewPassInput(e.target.value)}
                        placeholder="New passcode (min 6 characters)"
                        className="min-h-10 w-full rounded-xl border border-navy/15 bg-studio-bright px-3 text-sm text-navy"
                      />
                      <button
                        type="submit"
                        disabled={busy}
                        className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full bg-navy px-5 font-mono text-xs font-bold text-photon hover:bg-phase-b"
                      >
                        Update Passcode
                      </button>
                    </form>
                  ) : (
                    <p className="text-xs text-slate-ink">
                      Sign in with an active backend session to rotate passcodes (or set{" "}
                      <code>OORJA_ADMIN_PASSWORD</code> cleanly in Render environment variables).
                    </p>
                  )}
                </section>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
