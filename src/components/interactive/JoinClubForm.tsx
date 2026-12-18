"use client";

import { useState } from "react";
import { Check, Copy, Mail, Send, AlertCircle } from "lucide-react";
import { WINGS_CONTENT, SPARK_WING } from "@/content/wings";
import {
  buildApplicationDossier,
  validateJoinApplication,
  type ValidationErrors,
} from "@/lib/validation";
import type { JoinApplicationInput } from "@/types/domain";
import { cn } from "@/lib/cn";

const WING_OPTIONS = [...WINGS_CONTENT.map((w) => w.title), SPARK_WING.title];

const INITIAL_FORM: JoinApplicationInput = {
  fullName: "",
  rollNumber: "",
  email: "",
  semester: "Semester II (SP-2027)",
  primaryWing: WING_OPTIONS[0],
  roleInterest: "Hardware & Lab Builder",
  projectIdea: "",
  experienceLevel: "Beginner / Sem 1-2",
};

export function JoinClubForm() {
  const [form, setForm] = useState<JoinApplicationInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [dossier, setDossier] = useState<{
    subject: string;
    bodyText: string;
    mailtoHref: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateJoinApplication(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstKey = Object.keys(validationErrors)[0];
      const el = document.getElementById(`field-${firstKey}`);
      el?.focus();
      return;
    }

    const built = buildApplicationDossier(form);
    setDossier(built);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!dossier) return;
    try {
      await navigator.clipboard.writeText(dossier.bodyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="studio-card chamfer-card min-w-0 p-6 sm:p-8 lg:col-span-7 space-y-5 text-navy"
      >
        <div>
          <h2 className="font-display text-2xl font-extrabold text-navy">
            Oorja Cohort &amp; Project Intake
          </h2>
          <p className="mt-1 text-sm text-slate-ink">
            Prepare your structured application dossier for Oorja BIT Patna leads
            and faculty coordinators.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="field-fullName"
              className="block text-sm font-semibold text-navy"
            >
              Full Name
            </label>
            <input
              id="field-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Aarav Kumar…"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "err-fullName" : undefined}
              className={cn(
                "mt-1.5 h-11 w-full rounded-lg border bg-studio-bright px-3.5 text-sm text-navy placeholder:text-slate-ink/55 focus:outline-none",
                errors.fullName ? "border-phase-r" : "border-navy/20 focus:border-phase-b"
              )}
            />
            {errors.fullName ? (
              <p id="err-fullName" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-phase-r">
                <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.fullName}</span>
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="field-rollNumber"
              className="block text-sm font-semibold text-navy"
            >
              BIT Mesra Roll Number
            </label>
            <input
              id="field-rollNumber"
              name="rollNumber"
              type="text"
              spellCheck={false}
              autoComplete="off"
              placeholder="BTECH/15200/26…"
              value={form.rollNumber}
              onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
              aria-invalid={Boolean(errors.rollNumber)}
              aria-describedby={errors.rollNumber ? "err-rollNumber" : undefined}
              className={cn(
                "mt-1.5 h-11 w-full rounded-lg border bg-studio-bright px-3.5 font-mono text-sm text-navy uppercase placeholder:normal-case placeholder:text-slate-ink/55 focus:outline-none",
                errors.rollNumber ? "border-phase-r" : "border-navy/20 focus:border-phase-b"
              )}
            />
            {errors.rollNumber ? (
              <p id="err-rollNumber" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-phase-r">
                <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.rollNumber}</span>
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="field-email"
              className="block text-sm font-semibold text-navy"
            >
              Email Address
            </label>
            <input
              id="field-email"
              name="email"
              type="email"
              inputMode="email"
              spellCheck={false}
              autoComplete="email"
              placeholder="btech15200.26@bitmesra.ac.in…"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "err-email" : undefined}
              className={cn(
                "mt-1.5 h-11 w-full rounded-lg border bg-studio-bright px-3.5 text-sm text-navy placeholder:text-slate-ink/55 focus:outline-none",
                errors.email ? "border-phase-r" : "border-navy/20 focus:border-phase-b"
              )}
            />
            {errors.email ? (
              <p id="err-email" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-phase-r">
                <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="field-semester"
              className="block text-sm font-semibold text-navy"
            >
              Current Semester
            </label>
            <select
              id="field-semester"
              name="semester"
              value={form.semester}
              onChange={(e) => setForm({ ...form, semester: e.target.value })}
              className="mt-1.5 h-11 w-full rounded-lg border border-navy/20 bg-studio-bright px-3.5 text-sm text-navy focus:border-phase-b focus:outline-none"
            >
              <option>Semester I (MO-2026)</option>
              <option>Semester II (SP-2027)</option>
              <option>Semester III</option>
              <option>Semester IV</option>
              <option>Semester V</option>
              <option>Semester VI</option>
              <option>Semester VII</option>
              <option>Semester VIII</option>
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="field-primaryWing"
              className="block text-sm font-semibold text-navy"
            >
              Preferred Technical Wing
            </label>
            <select
              id="field-primaryWing"
              name="primaryWing"
              value={form.primaryWing}
              onChange={(e) => setForm({ ...form, primaryWing: e.target.value })}
              className="mt-1.5 h-11 w-full rounded-lg border border-navy/20 bg-studio-bright px-3.5 text-sm text-navy focus:border-phase-b focus:outline-none"
            >
              {WING_OPTIONS.map((wingTitle) => (
                <option key={wingTitle} value={wingTitle}>
                  {wingTitle}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="field-experienceLevel"
              className="block text-sm font-semibold text-navy"
            >
              Lab Readiness Tier
            </label>
            <select
              id="field-experienceLevel"
              name="experienceLevel"
              value={form.experienceLevel}
              onChange={(e) =>
                setForm({
                  ...form,
                  experienceLevel: e.target.value as JoinApplicationInput["experienceLevel"],
                })
              }
              className="mt-1.5 h-11 w-full rounded-lg border border-navy/20 bg-studio-bright px-3.5 text-sm text-navy focus:border-phase-b focus:outline-none"
            >
              <option value="Beginner / Sem 1-2">Beginner / Sem 1-2</option>
              <option value="Intermediate / Sem 3-4">Intermediate / Sem 3-4</option>
              <option value="Builder / Sem 5-8">Builder / Sem 5-8</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="field-roleInterest"
            className="block text-sm font-semibold text-navy"
          >
            Role / Contribution Track
          </label>
          <input
            id="field-roleInterest"
            name="roleInterest"
            type="text"
            placeholder="Hardware Builder, Embedded Firmware, Simscape Modeling, SPARK Mentor…"
            value={form.roleInterest}
            onChange={(e) => setForm({ ...form, roleInterest: e.target.value })}
            className="mt-1.5 h-11 w-full rounded-lg border border-navy/20 bg-studio-bright px-3.5 text-sm text-navy placeholder:text-slate-ink/55 focus:border-phase-b focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="field-projectIdea"
            className="block text-sm font-semibold text-navy"
          >
            What do you want to build, test, or learn in the EEE labs?
          </label>
          <textarea
            id="field-projectIdea"
            name="projectIdea"
            rows={4}
            placeholder="Example: Design an STM32-controlled MPPT boost converter and benchmark ripple on the DSO bench…"
            value={form.projectIdea}
            onChange={(e) => setForm({ ...form, projectIdea: e.target.value })}
            aria-invalid={Boolean(errors.projectIdea)}
            aria-describedby={errors.projectIdea ? "err-projectIdea" : undefined}
            className={cn(
              "mt-1.5 w-full rounded-lg border bg-studio-bright p-3.5 text-sm text-navy placeholder:text-slate-ink/55 focus:outline-none",
              errors.projectIdea ? "border-phase-r" : "border-navy/20 focus:border-phase-b"
            )}
          />
          {errors.projectIdea ? (
            <p id="err-projectIdea" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-phase-r">
              <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.projectIdea}</span>
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-phase-r px-7 text-sm font-bold text-photon shadow-md transition-transform hover:-translate-y-0.5 hover:bg-navy active:translate-y-0 sm:w-auto touch-manipulation"
        >
          <Send className="size-4" aria-hidden="true" />
          <span>Generate Induction Dossier</span>
        </button>
      </form>

      {/* Void Terminal Dossier Preview */}
      <aside className="min-w-0 lg:col-span-5 space-y-5" aria-live="polite">
        <div className="void-card chamfer-card p-6 sm:p-7 text-photon">
          <h3 className="font-display text-xl font-bold text-photon">
            {dossier ? "Dossier Ready to Transmit" : "Live Submission Packet"}
          </h3>
          <p className="mt-1.5 text-sm text-mist">
            {dossier
              ? "Send your verified packet directly to Oorja's official inbox or copy it for lab onboarding."
              : "Complete the intake form to compile a formatted Oorja BIT Patna dossier ready for email dispatch to oorjaclubbitp@gmail.com."}
          </p>

          {dossier ? (
            <div className="mt-5 space-y-4">
              <pre className="max-h-72 overflow-auto rounded-xl border border-white/15 bg-panel-dark p-4 font-mono text-xs leading-relaxed text-photon/95">
                {dossier.bodyText}
              </pre>
              <div className="flex flex-wrap gap-3">
                <a
                  href={dossier.mailtoHref}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-phase-y px-4 text-sm font-bold text-navy transition-colors hover:bg-phase-y/90"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  <span>Open Email Client</span>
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
                      <span>Copy Packet</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-dashed border-white/25 bg-panel-dark/70 p-5 text-xs leading-relaxed text-mist space-y-2">
              <p className="font-mono text-phase-y">INCLUDED IN DOSSIER:</p>
              <ul className="space-y-1.5 list-disc pl-4">
                <li>
                  Verified BIT Mesra Roll Number (
                  <code className="font-mono text-phase-y">BTECH/XXXXX/XX</code>)
                </li>
                <li>Assigned Oorja / SPARK Wing &amp; Lab Readiness Tier</li>
                <li>Hardware or Simulation Pitch for Faculty &amp; Lead Review</li>
              </ul>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
