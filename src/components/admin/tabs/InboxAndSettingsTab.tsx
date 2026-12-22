"use client";

import { useState, type ChangeEvent } from "react";
import {
  CloudUpload,
  Download,
  ExternalLink,
  Inbox,
  KeyRound,
  RefreshCw,
  Server,
  Trash2,
  Upload,
} from "lucide-react";
import type { ClubDataBundle } from "@/types/domain";
import type { InboxAdminProps } from "@/components/admin/adminShared";
import { cn } from "@/lib/cn";

export function InboxTab({
  inquiries,
  backendOnline,
  loading,
  onRefresh,
  onToggleStatus,
  onDelete,
}: InboxAdminProps) {
  return (
    <section className="space-y-4 rounded-2xl border border-navy/12 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Inbox className="size-5 text-phase-b" aria-hidden="true" />
            <h2 className="font-display text-xl font-extrabold text-navy">
              Student Inquiries Inbox ({inquiries.length})
            </h2>
          </div>
          <p className="text-xs text-slate-ink">
            Questions, induction interest, and SPARK contributions sent from the Connect form.
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={!backendOnline || loading}
          className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-navy/15 bg-studio-bright px-3.5 text-xs font-semibold text-navy hover:bg-navy hover:text-photon disabled:opacity-50"
        >
          <RefreshCw className="size-3.5" aria-hidden="true" />
          <span>Refresh Inbox</span>
        </button>
      </div>

      {!backendOnline ? (
        <div className="rounded-xl border border-dashed border-navy/20 bg-studio-bright p-6 text-center text-xs text-slate-ink">
          Connect your live backend server in Settings to inspect visitor inquiries.
        </div>
      ) : inquiries.length === 0 ? (
        <div className="rounded-xl border border-dashed border-navy/20 bg-studio-bright p-6 text-center text-xs text-slate-ink">
          Inbox is empty right now. Submissions from the Connect form appear here.
        </div>
      ) : (
        <div className="space-y-3">
          {inquiries.map((item) => (
            <article
              key={item.id}
              className={cn(
                "flex flex-col justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-start",
                item.status === "new"
                  ? "border-phase-b/30 bg-[#F4F8FF]"
                  : "border-navy/10 bg-studio-bright"
              )}
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 font-bold",
                      item.status === "new"
                        ? "bg-phase-r text-photon"
                        : "bg-emerald-100 text-emerald-800"
                    )}
                  >
                    {item.status.toUpperCase()}
                  </span>
                  <span className="rounded bg-navy/10 px-2 py-0.5 font-bold text-navy">
                    {item.topic}
                  </span>
                  {item.batch ? <span className="text-slate-ink">{item.batch}</span> : null}
                  <span className="text-slate-ink/75">
                    {new Date(item.createdAt).toLocaleString()}
                  </span>
                </div>
                <p className="font-display text-sm font-extrabold text-navy">
                  {item.name} ·{" "}
                  <span className="font-mono text-xs font-semibold text-phase-b">
                    {item.contact}
                  </span>
                </p>
                <p className="text-xs leading-relaxed text-slate-ink">{item.message}</p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleStatus(item)}
                  className="min-h-8 cursor-pointer rounded-lg border border-navy/15 bg-white px-3 text-xs font-semibold text-navy hover:bg-navy hover:text-photon"
                >
                  {item.status === "new" ? "Mark Reviewed" : "Reopen"}
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(item.id)}
                  aria-label={`Delete inquiry from ${item.name}`}
                  className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-navy/15 bg-white text-slate-ink hover:text-phase-r"
                >
                  <Trash2 className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

interface SettingsTabProps {
  draft: ClubDataBundle;
  serverUrlInput: string;
  setServerUrlInput: (val: string) => void;
  checkingServer: boolean;
  backendOnline: boolean;
  authToken: string;
  busy: boolean;
  source: string;
  ghToken: string;
  setGhToken: (val: string) => void;
  onProbeBackend: (url: string) => Promise<void>;
  onChangePassword: (current: string, next: string) => Promise<void>;
  onImportJson: (e: ChangeEvent<HTMLInputElement>) => Promise<void>;
  onDownloadJson: () => void;
  onDiscardDraft: () => void;
  onPublishGitHub: () => Promise<void>;
}

export function SettingsTab({
  draft,
  serverUrlInput,
  setServerUrlInput,
  checkingServer,
  backendOnline,
  authToken,
  busy,
  source,
  ghToken,
  setGhToken,
  onProbeBackend,
  onChangePassword,
  onImportJson,
  onDownloadJson,
  onDiscardDraft,
  onPublishGitHub,
}: SettingsTabProps) {
  const [curPass, setCurPass] = useState("");
  const [newPass, setNewPass] = useState("");

  return (
    <div className="space-y-6">
      {/* Backup & Restore */}
      <section className="space-y-4 rounded-2xl border border-navy/12 bg-white p-5 shadow-xs sm:p-6">
        <div>
          <h2 className="font-display text-lg font-extrabold text-navy">
            Backup, Restore &amp; GitHub Mirror Sync
          </h2>
          <p className="text-xs text-slate-ink">
            Download a full snapshot of your club data anytime or restore from a saved file.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onDownloadJson}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border border-navy/15 bg-studio-bright px-4 text-xs font-bold text-navy hover:bg-navy hover:text-photon"
          >
            <Download className="size-4" aria-hidden="true" />
            <span>Download Full Backup (.json)</span>
          </button>

          <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border border-navy/15 bg-studio-bright px-4 text-xs font-bold text-navy hover:bg-navy hover:text-photon">
            <Upload className="size-4" aria-hidden="true" />
            <span>Restore from Backup</span>
            <input
              type="file"
              accept="application/json"
              className="sr-only"
              onChange={(e) => void onImportJson(e)}
            />
          </label>

          {source === "preview" ? (
            <button
              type="button"
              onClick={onDiscardDraft}
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border border-phase-r/30 bg-red-50 px-4 text-xs font-bold text-[#9E1320]"
            >
              <RefreshCw className="size-4" aria-hidden="true" />
              <span>Discard Local Draft</span>
            </button>
          ) : null}
        </div>

        {/* GitHub Pages optional sync */}
        <div className="rounded-xl border border-navy/10 bg-studio-bright p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold text-navy">
              Sync Backup to GitHub (`public/data/club-data.json`)
            </p>
            <a
              href={`${draft.siteConfig.clubRepoUrl}/actions`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-phase-b hover:underline"
            >
              <span>GitHub Actions</span>
              <ExternalLink className="size-3" aria-hidden="true" />
            </a>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="password"
              value={ghToken}
              onChange={(e) => setGhToken(e.target.value)}
              placeholder="Optional GitHub Token (Contents: Read & Write)"
              className="min-h-9 flex-1 rounded-lg border border-navy/15 bg-white px-3 font-mono text-xs text-navy"
            />
            <button
              type="button"
              disabled={busy}
              onClick={() => void onPublishGitHub()}
              className="inline-flex min-h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-phase-y px-4 text-xs font-bold text-void disabled:opacity-60"
            >
              <CloudUpload className="size-3.5" aria-hidden="true" />
              <span>Push Snapshot</span>
            </button>
          </div>
        </div>
      </section>

      {/* Server & Security */}
      <section className="grid grid-cols-1 gap-5 rounded-2xl border border-navy/12 bg-white p-5 shadow-xs sm:p-6 lg:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-navy/12 bg-studio-bright p-4">
          <div className="flex items-center gap-2">
            <Server className="size-4 text-phase-b" aria-hidden="true" />
            <h3 className="font-display text-sm font-extrabold text-navy">
              Backend Server URL
            </h3>
          </div>
          <p className="text-xs text-slate-ink">
            Points to your Render API (`https://oorja-club-api.onrender.com`) or local server.
          </p>
          <div className="flex gap-2">
            <input
              type="url"
              value={serverUrlInput}
              onChange={(e) => setServerUrlInput(e.target.value)}
              className="min-h-9 flex-1 rounded-lg border border-navy/15 bg-white px-3 font-mono text-xs text-navy"
            />
            <button
              type="button"
              disabled={checkingServer}
              onClick={() => void onProbeBackend(serverUrlInput)}
              className="min-h-9 cursor-pointer rounded-lg bg-navy px-3.5 text-xs font-bold text-photon hover:bg-phase-b"
            >
              {checkingServer ? "Checking…" : "Connect"}
            </button>
          </div>
        </div>

        <div className="space-y-3 rounded-xl border border-navy/12 bg-studio-bright p-4">
          <div className="flex items-center gap-2">
            <KeyRound className="size-4 text-phase-r" aria-hidden="true" />
            <h3 className="font-display text-sm font-extrabold text-navy">
              Change Admin Passcode
            </h3>
          </div>
          <p className="text-xs text-slate-ink">
            Works when passcode is stored in SQLite (on Render with{" "}
            <code>OORJA_ADMIN_PASSWORD</code> env var set, update passcode in Render Dashboard).
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <input
              type="password"
              value={curPass}
              onChange={(e) => setCurPass(e.target.value)}
              placeholder="Current passcode"
              className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-xs text-navy"
            />
            <input
              type="password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="New passcode (6+ chars)"
              className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-xs text-navy"
            />
          </div>
          <button
            type="button"
            disabled={!backendOnline || !authToken || busy}
            onClick={() => {
              void onChangePassword(curPass, newPass).then(() => {
                setCurPass("");
                setNewPass("");
              });
            }}
            className="inline-flex min-h-9 cursor-pointer items-center rounded-lg bg-navy px-4 text-xs font-bold text-photon hover:bg-phase-b disabled:opacity-50"
          >
            Update Passcode
          </button>
        </div>
      </section>
    </div>
  );
}
