"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronDown,
  Lock,
  RefreshCw,
  Server,
  ShieldCheck,
} from "lucide-react";
import { withBasePath } from "@/lib/assets";
import { cn } from "@/lib/cn";

interface AdminLoginScreenProps {
  backendOnline: boolean;
  checkingServer: boolean;
  authConfigured: boolean;
  serverUrlInput: string;
  setServerUrlInput: (val: string) => void;
  activeApi: string;
  passcodeInput: string;
  setPasscodeInput: (val: string) => void;
  busy: boolean;
  toast: { kind: "ok" | "err"; text: string } | null;
  onProbeBackend: (url: string) => Promise<void>;
  onSubmitAuth: (e: FormEvent) => Promise<void>;
  onOpenOfflineDraft: () => void;
}

export function AdminLoginScreen({
  backendOnline,
  checkingServer,
  authConfigured,
  serverUrlInput,
  setServerUrlInput,
  activeApi,
  passcodeInput,
  setPasscodeInput,
  busy,
  toast,
  onProbeBackend,
  onSubmitAuth,
  onOpenOfflineDraft,
}: AdminLoginScreenProps) {
  const [showAdvancedServer, setShowAdvancedServer] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#F1F4F9] text-navy">
      {/* Clean Admin Top Bar */}
      <header className="border-b border-navy/10 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Image
              src={withBasePath("/brand/oorja-emblem.webp")}
              alt="Oorja Club Crest"
              width={36}
              height={36}
              className="size-9 rounded-full bg-studio-bright p-0.5 object-cover ring-1 ring-navy/15"
            />
            <div>
              <p className="font-display text-sm font-extrabold text-navy">
                Oorja Admin Studio
              </p>
              <p className="font-mono text-[11px] text-slate-ink">
                BIT Mesra Patna · Site Manager
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-navy/15 bg-studio-bright px-3.5 text-xs font-semibold text-navy transition-colors hover:bg-navy hover:text-photon"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to Website</span>
          </Link>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-10">
        {toast ? (
          <div
            role="status"
            aria-live="polite"
            className={cn(
              "mb-4 rounded-xl border px-4 py-3 text-sm font-medium",
              toast.kind === "ok"
                ? "border-emerald-600/30 bg-emerald-50 text-emerald-900"
                : "border-phase-r/30 bg-red-50 text-[#9E1320]"
            )}
          >
            {toast.text}
          </div>
        ) : null}

        <div className="rounded-2xl border border-navy/12 bg-white p-6 shadow-[0_18px_40px_-24px_rgba(0,24,64,0.2)] sm:p-8">
          <div className="space-y-2 border-b border-navy/10 pb-5">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex size-10 items-center justify-center rounded-xl bg-navy text-phase-y">
                <Lock className="size-5" aria-hidden="true" />
              </div>

              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold",
                  backendOnline
                    ? "border-emerald-600/25 bg-emerald-50 text-emerald-800"
                    : checkingServer
                      ? "border-amber-600/25 bg-amber-50 text-amber-800"
                      : "border-navy/15 bg-studio-bright text-slate-ink"
                )}
              >
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    backendOnline
                      ? "bg-emerald-600"
                      : checkingServer
                        ? "animate-pulse bg-amber-500"
                        : "bg-slate-ink/50"
                  )}
                />
                <span>
                  {backendOnline
                    ? "Server Online"
                    : checkingServer
                      ? "Waking Server…"
                      : "Offline"}
                </span>
              </span>
            </div>

            <h1 className="pt-1 font-display text-xl font-extrabold text-navy sm:text-2xl">
              {backendOnline
                ? authConfigured
                  ? "Sign In to Manage Website"
                  : "Set Your Club Admin Passcode"
                : checkingServer
                  ? "Connecting to Club Server…"
                  : "Club Server Unavailable"}
            </h1>
            <p className="text-sm leading-relaxed text-slate-ink">
              {backendOnline
                ? authConfigured
                  ? "Enter your club passcode to post announcements, upload the SPARK PDF, add members, or customize any section."
                  : "Choose a passcode (6+ characters) to protect your club admin dashboard."
                : checkingServer
                  ? "Waking the Render backend from sleep (usually takes 15–35 seconds). Login will appear right away once ready."
                  : "Could not reach the backend server. You can retry connection below or open Preview Draft mode."}
            </p>
          </div>

          <div className="mt-5 space-y-4">
            {backendOnline ? (
              <form onSubmit={(e) => void onSubmitAuth(e)} className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="admin-passcode"
                    className="block text-xs font-semibold text-navy"
                  >
                    {authConfigured ? "Admin Passcode" : "Create Admin Passcode"}
                  </label>
                  <input
                    id="admin-passcode"
                    type="password"
                    required
                    minLength={6}
                    autoFocus
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    placeholder="Enter passcode…"
                    className="min-h-11 w-full rounded-xl border border-navy/18 bg-studio-bright px-3.5 text-sm text-navy focus:border-navy focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-navy px-5 text-sm font-bold text-photon transition-colors hover:bg-phase-b disabled:opacity-60"
                >
                  <ShieldCheck className="size-4 text-phase-y" aria-hidden="true" />
                  <span>
                    {busy
                      ? "Signing In…"
                      : authConfigured
                        ? "Open Dashboard"
                        : "Initialize & Sign In"}
                  </span>
                </button>
              </form>
            ) : (
              <div className="space-y-3 rounded-xl border border-navy/10 bg-studio-bright p-4">
                <button
                  type="button"
                  disabled={checkingServer}
                  onClick={() => void onProbeBackend(serverUrlInput)}
                  className="inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-navy px-4 text-xs font-bold text-photon transition-colors hover:bg-phase-b disabled:opacity-60"
                >
                  <RefreshCw
                    className={cn("size-3.5", checkingServer && "animate-spin")}
                    aria-hidden="true"
                  />
                  <span>
                    {checkingServer ? "Checking Server…" : "Retry Server Connection"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onOpenOfflineDraft}
                  className="inline-flex min-h-10 w-full cursor-pointer items-center justify-center rounded-xl border border-navy/20 bg-white px-4 text-xs font-semibold text-navy transition-colors hover:bg-studio"
                >
                  Open Offline Draft Workspace
                </button>
              </div>
            )}

            {/* Collapsible Server URL for beginners */}
            <div className="border-t border-navy/10 pt-3">
              <button
                type="button"
                onClick={() => setShowAdvancedServer((v) => !v)}
                className="flex w-full cursor-pointer items-center justify-between text-xs font-medium text-slate-ink hover:text-navy"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Server className="size-3.5" aria-hidden="true" />
                  <span>Server Address ({activeApi || "localhost:4000"})</span>
                </span>
                <ChevronDown
                  className={cn(
                    "size-4 transition-transform",
                    showAdvancedServer && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>

              {showAdvancedServer ? (
                <div className="mt-2.5 flex gap-2">
                  <input
                    type="url"
                    value={serverUrlInput}
                    onChange={(e) => setServerUrlInput(e.target.value)}
                    placeholder="https://oorja-club-api.onrender.com"
                    className="min-h-9 flex-1 rounded-lg border border-navy/15 bg-studio-bright px-3 font-mono text-xs text-navy"
                  />
                  <button
                    type="button"
                    disabled={checkingServer}
                    onClick={() => void onProbeBackend(serverUrlInput)}
                    className="min-h-9 cursor-pointer rounded-lg border border-navy/15 bg-white px-3 text-xs font-semibold text-navy hover:bg-navy hover:text-photon"
                  >
                    Connect
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
