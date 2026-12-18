"use client";

import { useState } from "react";
import { Check, Copy, Mail, Send, AlertCircle, Sparkles } from "lucide-react";
import { CLUB_EVENTS } from "@/content/events";
import { CLUB_WINGS, SPARK_HIGHLIGHT } from "@/content/highlights";
import {
  buildRsvpPass,
  validateRsvp,
  type ValidationErrors,
} from "@/lib/validation";
import type { RsvpInput } from "@/types/domain";
import {
  ChamferVectorFrame,
  FolderTabSvg,
  OorjaApertureSvg,
  StarClusterSvg,
} from "@/components/svg/PortalSvgs";
import { cn } from "@/lib/cn";

const EVENT_CHOICES = [
  ...CLUB_EVENTS.map((e) => e.title),
  SPARK_HIGHLIGHT.title,
  ...CLUB_WINGS.map((w) => `Wing: ${w}`),
];

const INITIAL_FORM: RsvpInput = {
  fullName: "",
  rollNumber: "",
  email: "",
  batchYear: "1st Year",
  eventChoice: EVENT_CHOICES[0],
  note: "",
};

export function JoinClubForm() {
  const [form, setForm] = useState<RsvpInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [pass, setPass] = useState<{
    passCode: string;
    subject: string;
    bodyText: string;
    mailtoHref: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateRsvp(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstKey = Object.keys(validationErrors)[0];
      document.getElementById(`field-${firstKey}`)?.focus();
      return;
    }

    setPass(buildRsvpPass(form));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!pass) return;
    try {
      await navigator.clipboard.writeText(pass.bodyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-start">
      <div className="min-w-0 lg:col-span-7">
        <FolderTabSvg label="RSVP // OORJA PASS" tone="navy" />
        <ChamferVectorFrame
          variant="top-right"
          strokeColor="#001840"
          bgColor="#FFFFFF"
          className="p-6 sm:p-8 text-navy shadow-[0_20px_50px_-24px_rgba(0,24,64,0.22)]"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="field-fullName" className="block text-sm font-semibold text-navy">
                  Full Name
                </label>
                <input
                  id="field-fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Aarav Kumar"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  aria-invalid={Boolean(errors.fullName)}
                  className={cn(
                    "mt-1.5 h-11 w-full rounded-lg border bg-studio-bright px-3.5 text-sm text-navy focus:outline-none",
                    errors.fullName ? "border-phase-r" : "border-navy/20 focus:border-phase-b"
                  )}
                />
                {errors.fullName ? (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-phase-r">
                    <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.fullName}</span>
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="field-rollNumber" className="block text-sm font-semibold text-navy">
                  BIT Mesra Roll Number
                </label>
                <input
                  id="field-rollNumber"
                  name="rollNumber"
                  type="text"
                  spellCheck={false}
                  autoComplete="off"
                  placeholder="BTECH/15200/26"
                  value={form.rollNumber}
                  onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
                  aria-invalid={Boolean(errors.rollNumber)}
                  className={cn(
                    "mt-1.5 h-11 w-full rounded-lg border bg-studio-bright px-3.5 font-mono text-sm text-navy uppercase focus:outline-none",
                    errors.rollNumber ? "border-phase-r" : "border-navy/20 focus:border-phase-b"
                  )}
                />
                {errors.rollNumber ? (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-phase-r">
                    <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.rollNumber}</span>
                  </p>
                ) : null}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="field-email" className="block text-sm font-semibold text-navy">
                  Email Address
                </label>
                <input
                  id="field-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@bitmesra.ac.in"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  aria-invalid={Boolean(errors.email)}
                  className={cn(
                    "mt-1.5 h-11 w-full rounded-lg border bg-studio-bright px-3.5 text-sm text-navy focus:outline-none",
                    errors.email ? "border-phase-r" : "border-navy/20 focus:border-phase-b"
                  )}
                />
                {errors.email ? (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-phase-r">
                    <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="field-batchYear" className="block text-sm font-semibold text-navy">
                  Batch
                </label>
                <select
                  id="field-batchYear"
                  name="batchYear"
                  value={form.batchYear}
                  onChange={(e) => setForm({ ...form, batchYear: e.target.value })}
                  className="mt-1.5 h-11 w-full rounded-lg border border-navy/20 bg-studio-bright px-3.5 text-sm text-navy focus:border-phase-b focus:outline-none"
                >
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year / PG</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="field-eventChoice" className="block text-sm font-semibold text-navy">
                Event / Spotlight Track
              </label>
              <select
                id="field-eventChoice"
                name="eventChoice"
                value={form.eventChoice}
                onChange={(e) => setForm({ ...form, eventChoice: e.target.value })}
                className="mt-1.5 h-11 w-full rounded-lg border border-navy/20 bg-studio-bright px-3.5 text-sm text-navy focus:border-phase-b focus:outline-none"
              >
                {EVENT_CHOICES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="field-note" className="block text-sm font-semibold text-navy">
                Idea or Note <span className="font-normal text-slate-ink">(optional)</span>
              </label>
              <input
                id="field-note"
                name="note"
                type="text"
                placeholder="One line on what excites you about Oorja or SPARK…"
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                className="mt-1.5 h-11 w-full rounded-lg border border-navy/20 bg-studio-bright px-3.5 text-sm text-navy focus:border-phase-b focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-phase-r px-7 text-sm font-bold text-photon shadow-md transition-transform hover:-translate-y-0.5 hover:bg-navy sm:w-auto touch-manipulation"
            >
              <Send className="size-4" aria-hidden="true" />
              <span>Generate Digital Pass</span>
            </button>
          </form>
        </ChamferVectorFrame>
      </div>

      {/* Digital Event Pass Preview */}
      <aside className="min-w-0 lg:col-span-5" aria-live="polite">
        <FolderTabSvg
          label={pass ? `PASS // ${pass.passCode}` : "PREVIEW // PASS"}
          tone="red"
          icon={<Sparkles className="size-3.5 text-phase-y" aria-hidden="true" />}
        />
        <ChamferVectorFrame
          variant="double-notch"
          strokeColor="#D80000"
          bgColor="#030A1C"
          className="p-6 sm:p-7 text-photon"
        >
          <div className="flex items-center justify-between border-b border-dashed border-white/20 pb-4">
            <div className="flex items-center gap-2.5">
              <OorjaApertureSvg className="size-8" variant="ryb" />
              <div>
                <p className="font-mono text-xs font-bold text-phase-y">
                  OORJA · BIT PATNA
                </p>
                <p className="text-[11px] text-mist">Event &amp; Society Pass</p>
              </div>
            </div>
            <StarClusterSvg className="h-6 w-7" />
          </div>

          {pass ? (
            <div className="mt-5 space-y-4">
              <p className="font-display text-xl font-bold text-photon">
                Pass Ready — {pass.passCode}
              </p>
              <pre className="max-h-60 overflow-auto rounded-lg border border-white/15 bg-panel-dark p-3.5 font-mono text-xs leading-relaxed text-photon/95">
                {pass.bodyText}
              </pre>
              <div className="flex flex-wrap gap-3">
                <a
                  href={pass.mailtoHref}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-phase-y px-4 text-sm font-bold text-navy hover:bg-photon transition-colors"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  <span>Send RSVP</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/25 bg-panel-dark px-4 text-sm font-semibold text-photon hover:border-phase-y"
                >
                  {copied ? (
                    <>
                      <Check className="size-4 text-phase-y" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-4 text-phase-y" aria-hidden="true" />
                      <span>Copy Pass</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-3 text-sm text-mist">
              <p className="font-display text-xl font-bold text-photon">
                Claim your spot in seconds.
              </p>
              <p className="leading-relaxed">
                Fill your BIT Patna roll number and event track to mint an
                instant RSVP pass ready to send to Oorja coordinators.
              </p>
            </div>
          )}
        </ChamferVectorFrame>
      </aside>
    </div>
  );
}
