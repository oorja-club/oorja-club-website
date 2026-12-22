"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Bell,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  RefreshCw,
  Settings,
  Sliders,
  Users,
  X,
} from "lucide-react";
import { withBasePath } from "@/lib/assets";
import { DEFAULT_CLUB_DATA } from "@/content/defaultData";
import { normalizeClubBundle } from "@/lib/clubDataNormalize";
import { resolveDefaultApiUrl, useClubData } from "@/context/ClubDataContext";
import { publishBundleToGitHub } from "@/lib/githubPublish";
import type {
  ClubBatch,
  ClubDataBundle,
  ClubInquiry,
  ClubMemberProfile,
} from "@/types/domain";
import { cn } from "@/lib/cn";
import {
  GITHUB_TOKEN_STORAGE_KEY,
  TOKEN_STORAGE_KEY,
  type AdminTabId,
} from "@/components/admin/adminShared";
import { AdminLoginScreen } from "@/components/admin/AdminLoginScreen";
import { OverviewTab } from "@/components/admin/tabs/OverviewTab";
import { AnnouncementsTab } from "@/components/admin/tabs/AnnouncementsTab";
import { MagazineTab } from "@/components/admin/tabs/MagazineTab";
import { SiteCustomizeTab } from "@/components/admin/tabs/SiteCustomizeTab";
import { AchievementsTab } from "@/components/admin/tabs/AchievementsTab";
import { PeopleTab } from "@/components/admin/tabs/PeopleTab";
import { InboxTab, SettingsTab } from "@/components/admin/tabs/InboxAndSettingsTab";

export function AdminClient() {
  const {
    data,
    source,
    apiUrl,
    setApiUrl,
    applyLiveBundle,
    refreshData,
    savePreviewDraft,
    clearPreviewDraft,
  } = useClubData();

  const [draft, setDraft] = useState<ClubDataBundle>(data);
  const [syncedSourceData, setSyncedSourceData] = useState<ClubDataBundle>(data);
  const [activeTab, setActiveTab] = useState<AdminTabId>("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [serverUrlInput, setServerUrlInput] = useState("");
  const [backendOnline, setBackendOnline] = useState(false);
  const [checkingServer, setCheckingServer] = useState(true);
  const [backendSupportsV2, setBackendSupportsV2] = useState(true);
  const [authConfigured, setAuthConfigured] = useState(false);
  const [authToken, setAuthToken] = useState("");
  const [offlineUnlocked, setOfflineUnlocked] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState("");

  const [ghToken, setGhToken] = useState("");
  const [toast, setToast] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [inquiries, setInquiries] = useState<ClubInquiry[]>([]);

  if (syncedSourceData !== data) {
    setSyncedSourceData(data);
    setDraft(normalizeClubBundle(data, DEFAULT_CLUB_DATA));
  }

  const notify = useCallback((kind: "ok" | "err", text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  }, []);

  const probeBackend = useCallback(
    async (targetUrl: string) => {
      const clean = targetUrl.trim().replace(/\/+$/, "");
      if (!clean) {
        setBackendOnline(false);
        setCheckingServer(false);
        return;
      }
      setCheckingServer(true);
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 45_000);
      try {
        const health = await fetch(`${clean}/api/health`, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!health.ok) throw new Error("Server unreachable");
        const status = (await fetch(`${clean}/api/auth/status`, {
          signal: controller.signal,
          cache: "no-store",
        }).then((r) => r.json())) as { configured?: boolean };
        const contentCheck = await fetch(`${clean}/api/content`, {
          signal: controller.signal,
          cache: "no-store",
        })
          .then((r) => r.json())
          .catch(() => null) as { announcements?: unknown } | null;
        setBackendOnline(true);
        setBackendSupportsV2(
          Boolean(contentCheck && Array.isArray(contentCheck.announcements))
        );
        setAuthConfigured(Boolean(status.configured));
        setApiUrl(clean);
      } catch {
        setBackendOnline(false);
      } finally {
        window.clearTimeout(timer);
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
      // Ignore silent inquiry fetch failure
    }
  }, []);

  useEffect(() => {
    if (!backendOnline || !authToken || !activeApi) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (!cancelled) void fetchInquiriesList(activeApi, authToken);
    }, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [backendOnline, authToken, activeApi, fetchInquiriesList]);

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeApi) return;
    setBusy(true);
    try {
      const endpoint = authConfigured ? "/api/auth/login" : "/api/auth/setup";
      const res = await fetch(`${activeApi}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passcodeInput }),
      });
      const payload = await res.json();
      if (!res.ok) throw new Error(payload.error || "Authentication failed");
      window.sessionStorage.setItem(TOKEN_STORAGE_KEY, payload.token);
      setAuthToken(payload.token);
      setAuthConfigured(true);
      setPasscodeInput("");
      await refreshData();
      notify("ok", "Signed in cleanly — ready to customize live website.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not sign in.");
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = () => {
    window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    setAuthToken("");
    setOfflineUnlocked(false);
    notify("ok", "Signed out cleanly.");
  };

  const apiRequest = useCallback(
    async (endpoint: string, method: "PUT" | "POST" | "DELETE", body?: unknown) => {
      if (!backendOnline || !authToken) return null;
      const res = await fetch(`${activeApi}${endpoint}`, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });
      const dataJson = await res.json().catch(() => ({}));
      if (res.status === 401) {
        window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
        setAuthToken("");
        throw new Error("Session expired — please sign in again.");
      }
      if (!res.ok) throw new Error(dataJson.error || "Request failed");
      return dataJson;
    },
    [activeApi, authToken, backendOnline]
  );

  const persistSection = async (
    nextBundle: ClubDataBundle,
    endpoint: string,
    payload: unknown,
    successMsg: string,
    method: "PUT" | "POST" | "DELETE" = "PUT"
  ) => {
    setBusy(true);
    try {
      const normalized = normalizeClubBundle(nextBundle, DEFAULT_CLUB_DATA);
      if (backendOnline && authToken) {
        await apiRequest(endpoint, method, payload);
        applyLiveBundle(normalized);
        await refreshData();
        notify("ok", `${successMsg} (Live website updated)`);
      } else {
        savePreviewDraft(normalized);
        notify("ok", `${successMsg} (Saved to Preview Draft)`);
      }
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not save updates.");
    } finally {
      setBusy(false);
    }
  };

  const handleSaveBatch = async (batch: ClubBatch) => {
    const exists = draft.batches.some((b) => b.id === batch.id);
    const updatedBatches = exists
      ? draft.batches.map((b) => (b.id === batch.id ? batch : b))
      : [...draft.batches, batch];
    const nextDraft = { ...draft, batches: updatedBatches };
    setDraft(nextDraft);
    await persistSection(
      nextDraft,
      exists ? `/api/content/batches/${encodeURIComponent(batch.id)}` : "/api/content/batches",
      batch,
      `Batch "${batch.name}" saved`,
      exists ? "PUT" : "POST"
    );
  };

  const handleDeleteBatch = async (batch: ClubBatch) => {
    if (draft.batches.length <= 1) {
      notify("err", "Keep at least one batch cohort configured.");
      return;
    }
    const nextBatches = draft.batches.filter((b) => b.id !== batch.id);
    const nextDraft = { ...draft, batches: nextBatches };
    setDraft(nextDraft);
    await persistSection(
      nextDraft,
      `/api/content/batches/${encodeURIComponent(batch.id)}`,
      undefined,
      `Removed batch "${batch.name}"`,
      "DELETE"
    );
  };

  const handleSaveMember = async (member: ClubMemberProfile) => {
    if (!member.name.trim()) {
      notify("err", "Member name is required.");
      return;
    }
    const isExisting = Boolean(member.id && draft.members.some((m) => m.id === member.id));
    const normalized: ClubMemberProfile = {
      ...member,
      id: member.id || `mem-${Date.now().toString(36)}`,
      initials: member.initials?.trim() || "OO",
    };
    const nextMembers = isExisting
      ? draft.members.map((m) => (m.id === normalized.id ? normalized : m))
      : [...draft.members, normalized];
    const nextDraft = { ...draft, members: nextMembers };
    setDraft(nextDraft);
    await persistSection(
      nextDraft,
      isExisting
        ? `/api/content/members/${encodeURIComponent(normalized.id)}`
        : "/api/content/members",
      normalized,
      `${normalized.name} saved`,
      isExisting ? "PUT" : "POST"
    );
  };

  const handleDeleteMember = async (member: ClubMemberProfile) => {
    const nextDraft = {
      ...draft,
      members: draft.members.filter((m) => m.id !== member.id),
    };
    setDraft(nextDraft);
    await persistSection(
      nextDraft,
      `/api/content/members/${encodeURIComponent(member.id)}`,
      undefined,
      `Removed ${member.name}`,
      "DELETE"
    );
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2) + "\n"], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "oorja-club-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    notify("ok", "Downloaded backup file cleanly.");
  };

  const handleImportJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = normalizeClubBundle(
        JSON.parse(text) as Partial<ClubDataBundle>,
        DEFAULT_CLUB_DATA
      );
      setDraft(parsed);
      await persistSection(parsed, "/api/content", parsed, "Backup restored");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not import backup JSON.");
    } finally {
      e.target.value = "";
    }
  };

  const handlePublishGitHub = async () => {
    if (!ghToken.trim()) {
      notify("err", "Paste a GitHub Fine-Grained Token (Contents: Read & Write) first.");
      return;
    }
    setBusy(true);
    try {
      window.sessionStorage.setItem(GITHUB_TOKEN_STORAGE_KEY, ghToken.trim());
      const res = await publishBundleToGitHub({ token: ghToken.trim(), bundle: draft });
      notify("ok", `Synced backup to GitHub${res.commitSha ? ` (${res.commitSha.slice(0, 7)})` : ""}.`);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "GitHub publish failed.");
    } finally {
      setBusy(false);
    }
  };

  const handleToggleInquiryStatus = async (item: ClubInquiry) => {
    const nextStatus = item.status === "new" ? "reviewed" : "new";
    try {
      const res = (await apiRequest(
        `/api/inquiries/${encodeURIComponent(item.id)}`,
        "PUT",
        { status: nextStatus }
      )) as { inquiry?: ClubInquiry } | null;
      if (res?.inquiry) {
        setInquiries((prev) =>
          prev.map((q) => (q.id === item.id ? res.inquiry! : q))
        );
        notify("ok", `Marked as ${nextStatus}.`);
      }
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Failed to update inquiry.");
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    try {
      await apiRequest(`/api/inquiries/${encodeURIComponent(id)}`, "DELETE");
      setInquiries((prev) => prev.filter((q) => q.id !== id));
      notify("ok", "Inquiry deleted.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Failed to delete inquiry.");
    }
  };

  const handleRotatePassword = async (currentPassword: string, newPassword: string) => {
    if (newPassword.trim().length < 6) {
      notify("err", "New passcode must be at least 6 characters long.");
      return;
    }
    setBusy(true);
    try {
      await apiRequest("/api/auth/password", "POST", {
        currentPassword,
        newPassword: newPassword.trim(),
      });
      notify("ok", "Admin passcode updated cleanly.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not update passcode.");
    } finally {
      setBusy(false);
    }
  };

  const unreadInquiriesCount = useMemo(
    () => inquiries.filter((q) => q.status === "new").length,
    [inquiries]
  );
  const activeAnnouncementsCount = useMemo(
    () => (draft.announcements || []).filter((a) => a.active !== false).length,
    [draft.announcements]
  );

  if (!isAuthenticated) {
    return (
      <AdminLoginScreen
        backendOnline={backendOnline}
        checkingServer={checkingServer}
        authConfigured={authConfigured}
        serverUrlInput={serverUrlInput}
        setServerUrlInput={setServerUrlInput}
        activeApi={activeApi}
        passcodeInput={passcodeInput}
        setPasscodeInput={setPasscodeInput}
        busy={busy}
        toast={toast}
        onProbeBackend={probeBackend}
        onSubmitAuth={handleAuthSubmit}
        onOpenOfflineDraft={() => setOfflineUnlocked(true)}
      />
    );
  }

  const navItems = [
    { id: "overview" as const, label: "Dashboard Home", icon: LayoutDashboard },
    {
      id: "announcements" as const,
      label: "Announcements",
      icon: Bell,
      badge: activeAnnouncementsCount,
    },
    { id: "magazine" as const, label: "SPARK Magazine & PDF", icon: BookOpen },
    { id: "site" as const, label: "Customize Whole Site", icon: Sliders },
    { id: "achievements" as const, label: "Achievements", icon: Award },
    {
      id: "people" as const,
      label: "Batches & Members",
      icon: Users,
      badge: draft.members.length,
    },
    {
      id: "inquiries" as const,
      label: "Student Inbox",
      icon: Inbox,
      badge: unreadInquiriesCount,
      alertBadge: unreadInquiriesCount > 0,
    },
    { id: "settings" as const, label: "Backup & Settings", icon: Settings },
  ];

  const activeNav = navItems.find((n) => n.id === activeTab) || navItems[0];

  const sharedProps = {
    draft,
    setDraft,
    busy,
    activeApi,
    authToken,
    backendOnline,
    persistSection,
    notify,
    setActiveTab,
  };

  return (
    <div className="flex min-h-screen bg-[#F1F4F9] text-navy">
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-navy/10 bg-[#050F28] text-photon lg:flex">
        <div className="flex h-16 items-center gap-3 border-b border-white/10 px-5">
          <Image
            src={withBasePath("/brand/oorja-emblem.webp")}
            alt="Oorja Crest"
            width={34}
            height={34}
            className="size-8.5 rounded-full bg-white p-0.5 object-cover"
          />
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-extrabold text-photon">
              {draft.siteConfig.clubName} Studio
            </p>
            <p className="truncate font-mono text-[10px] text-mist/80">
              Admin Dashboard
            </p>
          </div>
        </div>

        <nav aria-label="Dashboard sections" className="flex-1 space-y-1 p-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "flex w-full min-h-10 cursor-pointer items-center justify-between gap-2 rounded-xl px-3 text-left text-xs font-semibold transition-colors",
                  active
                    ? "bg-phase-y text-void font-bold"
                    : "text-mist hover:bg-white/8 hover:text-photon"
                )}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge !== undefined && item.badge > 0 ? (
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums",
                      active
                        ? "bg-void/15 text-void"
                        : item.alertBadge
                          ? "bg-phase-r text-photon"
                          : "bg-white/12 text-photon"
                    )}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-3 space-y-2">
          <Link
            href="/"
            className="flex min-h-9 w-full items-center justify-between rounded-xl border border-white/15 bg-white/6 px-3 text-xs font-semibold text-photon hover:border-phase-y hover:text-phase-y"
          >
            <span>View Public Site</span>
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex min-h-9 w-full cursor-pointer items-center gap-2 rounded-xl px-3 text-xs font-semibold text-mist hover:bg-white/6 hover:text-photon"
          >
            <LogOut className="size-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Navigation */}
      {mobileNavOpen ? (
        <div
          className="fixed inset-0 z-50 flex bg-void/70 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-72 max-w-[85vw] flex-col bg-[#050F28] text-photon shadow-2xl"
          >
            <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
              <span className="font-display text-sm font-extrabold">Oorja Studio</span>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close sidebar"
                className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg bg-white/10 text-photon"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto p-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileNavOpen(false);
                    }}
                    className={cn(
                      "flex w-full min-h-10 cursor-pointer items-center justify-between gap-2 rounded-xl px-3 text-left text-xs font-semibold",
                      active ? "bg-phase-y font-bold text-void" : "text-mist hover:bg-white/8"
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="size-4" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    {item.badge !== undefined && item.badge > 0 ? (
                      <span className="rounded-full bg-white/15 px-1.5 py-0.5 font-mono text-[10px] font-bold">
                        {item.badge}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </nav>
            <div className="border-t border-white/10 p-3 space-y-2">
              <Link
                href="/"
                className="flex min-h-9 items-center justify-between rounded-xl border border-white/15 px-3 text-xs font-semibold text-photon"
              >
                <span>View Public Site</span>
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex min-h-9 w-full cursor-pointer items-center gap-2 rounded-xl px-3 text-xs font-semibold text-mist"
              >
                <LogOut className="size-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>
        </div>
      ) : null}

      {/* Main Workspace Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Dashboard Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-navy/10 bg-white/95 px-4 backdrop-blur-xs sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border border-navy/15 bg-studio-bright text-navy lg:hidden"
            >
              <Menu className="size-4" aria-hidden="true" />
            </button>
            <h1 className="truncate font-display text-base font-extrabold text-navy sm:text-lg">
              {activeNav.label}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            {source === "preview" ? (
              <button
                type="button"
                onClick={clearPreviewDraft}
                className="hidden cursor-pointer items-center gap-1 rounded-lg border border-phase-r/30 bg-red-50 px-2.5 py-1 text-[11px] font-bold text-[#9E1320] sm:inline-flex"
              >
                <RefreshCw className="size-3" aria-hidden="true" />
                <span>Discard Draft</span>
              </button>
            ) : null}

            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold",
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
              <span className="hidden sm:inline">
                {backendOnline ? "Live Server Connected" : "Preview Draft Mode"}
              </span>
              <span className="sm:hidden">{backendOnline ? "Live" : "Draft"}</span>
            </span>

            <Link
              href="/"
              className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-navy/15 bg-studio-bright px-3 text-xs font-bold text-navy hover:bg-navy hover:text-photon lg:hidden"
            >
              <span>Site</span>
              <ExternalLink className="size-3" aria-hidden="true" />
            </Link>
          </div>
        </header>

        {/* Workspace Canvas */}
        <div className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6">
          {backendOnline && !backendSupportsV2 ? (
            <div
              role="status"
              className="mb-5 rounded-xl border border-amber-500/40 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-950"
            >
              <strong>Backend update needed on Render:</strong>{" "}
              <code>{activeApi}</code> is currently running an older API build without
              Announcements &amp; PDF upload endpoints. Open your{" "}
              <a
                href="https://dashboard.render.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline"
              >
                Render Dashboard
              </a>{" "}
              and trigger <strong>Manual Deploy → Deploy latest commit</strong> (or re-enable Auto-Deploy) to activate all CMS features live.
            </div>
          ) : null}
          {toast ? (
            <div
              role="status"
              aria-live="polite"
              className={cn(
                "mb-5 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium shadow-xs",
                toast.kind === "ok"
                  ? "border-emerald-600/30 bg-emerald-50 text-emerald-900"
                  : "border-phase-r/30 bg-red-50 text-[#9E1320]"
              )}
            >
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
              <span>{toast.text}</span>
            </div>
          ) : null}

          {activeTab === "overview" ? (
            <OverviewTab
              {...sharedProps}
              inquiries={inquiries}
              unreadInquiriesCount={unreadInquiriesCount}
            />
          ) : null}

          {activeTab === "announcements" ? <AnnouncementsTab {...sharedProps} /> : null}

          {activeTab === "magazine" ? <MagazineTab {...sharedProps} /> : null}

          {activeTab === "site" ? <SiteCustomizeTab {...sharedProps} /> : null}

          {activeTab === "achievements" ? <AchievementsTab {...sharedProps} /> : null}

          {activeTab === "people" ? (
            <PeopleTab
              {...sharedProps}
              onSaveBatch={handleSaveBatch}
              onDeleteBatch={handleDeleteBatch}
              onSaveMember={handleSaveMember}
              onDeleteMember={handleDeleteMember}
            />
          ) : null}

          {activeTab === "inquiries" ? (
            <InboxTab
              inquiries={inquiries}
              backendOnline={backendOnline}
              loading={busy}
              onRefresh={() => void fetchInquiriesList(activeApi, authToken)}
              onToggleStatus={(item) => void handleToggleInquiryStatus(item)}
              onDelete={(id) => void handleDeleteInquiry(id)}
            />
          ) : null}

          {activeTab === "settings" ? (
            <SettingsTab
              draft={draft}
              serverUrlInput={serverUrlInput}
              setServerUrlInput={setServerUrlInput}
              checkingServer={checkingServer}
              backendOnline={backendOnline}
              authToken={authToken}
              busy={busy}
              source={source}
              ghToken={ghToken}
              setGhToken={setGhToken}
              onProbeBackend={probeBackend}
              onChangePassword={handleRotatePassword}
              onImportJson={handleImportJson}
              onDownloadJson={handleDownloadJson}
              onDiscardDraft={clearPreviewDraft}
              onPublishGitHub={handlePublishGitHub}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
