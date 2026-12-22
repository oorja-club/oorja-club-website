"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, CheckCircle2, Copy, Mail, MessageSquare, Send } from "lucide-react";
import { resolveDefaultApiUrl, useClubData } from "@/context/ClubDataContext";
import { ClubInfoCard } from "@/components/cards/ClubInfoCard";
import { OORJA_EASE, RevealHeaderBlock } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

const INQUIRY_TOPICS = [
  "Join Oorja Club",
  "SPARK Magazine Contribution",
  "Technical Showcase / Build",
  "Event & Collaboration",
  "General Inquiry",
];

export function ConnectSection() {
  const prefersReduced = useReducedMotion();
  const { data, apiUrl } = useClubData();
  const siteConfig = data.siteConfig;
  const sectionMeta = siteConfig.sections?.connect;

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [selectedBatch, setSelectedBatch] = useState<string>("");
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [inquiryState, setInquiryState] = useState<{
    kind: "ok" | "offline" | "err";
    text: string;
  } | null>(null);

  if (sectionMeta && sectionMeta.visible === false) return null;

  const batch = selectedBatch || data.batches[1]?.name || data.batches[0]?.name || "Batch 2K24";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const mailtoFallbackHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `[${topic}] ${name || "Student Inquiry"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nContact: ${contact}\nBatch: ${batch}\n\n${message}`
  )}`;

  const handleInquirySubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setSubmitting(true);
    setInquiryState(null);

    const targetApi = apiUrl || resolveDefaultApiUrl();
    if (!targetApi) {
      setSubmitting(false);
      setInquiryState({
        kind: "offline",
        text: "Backend API is offline in static preview. Use the direct email fallback below.",
      });
      return;
    }

    try {
      const res = await fetch(`${targetApi}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contact, batch, topic, message }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload?.error || "Submission failed");
      }
      setName("");
      setContact("");
      setMessage("");
      setInquiryState({
        kind: "ok",
        text: `Submitted cleanly (Ref: ${payload?.inquiry?.id || "saved"}). Our team will reach out soon.`,
      });
    } catch {
      setInquiryState({
        kind: "offline",
        text: "Could not reach backend server right now — click below to send via your email app instead.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="connect"
      aria-labelledby="connect-heading"
      className="relative z-30 overflow-x-clip border-t border-navy/10 bg-studio-crosshair py-14 text-navy sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealHeaderBlock
          className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end"
          dividerClassName="mt-6 h-px bg-navy/12 sm:mt-8"
        >
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-3 py-1 font-mono text-[11px] font-bold text-phase-r">
              <MessageSquare className="size-3.5" aria-hidden="true" />
              <span>SOCIAL &amp; CAMPUS DESK</span>
            </div>
            <h2
              id="connect-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl lg:text-5xl"
            >
              {sectionMeta?.heading || "Stay Connected with Oorja"}
            </h2>
            <p className="text-sm leading-relaxed text-slate-ink text-pretty sm:text-base lg:text-lg">
              {sectionMeta?.subtitle ||
                `Follow event announcements, send a note to the club inbox, contribute to SPARK, or visit us on ${siteConfig.institute}.`}
            </p>
          </div>

          <span className="font-mono text-xs font-semibold text-navy">
            {siteConfig.motto.toUpperCase()}
          </span>
        </RevealHeaderBlock>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-10 md:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          <div className="h-full">
            <ClubInfoCard
              className="h-full"
              tabLabel="INSTAGRAM"
              badge="PRIMARY FEED"
              title={siteConfig.instagramHandle}
              summary="Event announcements, OORJA '27 updates, showcase reels, and live highlight drops directly from campus."
              meta="Official Club Profile"
              tone="red"
              surface="light"
              action={{
                label: "Open Instagram",
                href: siteConfig.instagramUrl,
                external: true,
              }}
            />
          </div>

          <div className="h-full">
            <ClubInfoCard
              className="h-full"
              tabLabel="CLUB DESK"
              badge="DIRECT EMAIL"
              title={siteConfig.email}
              summary="Reach out for student induction, speaker sessions, inter-club collaborations, or SPARK magazine submissions."
              meta="Verified Club Inbox"
              tone="gold"
              surface="light"
              action={{
                label: "Compose Email",
                href: `mailto:${siteConfig.email}`,
              }}
              extraSlot={
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={cn(
                      "inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-r touch-manipulation",
                      copied
                        ? "border-navy bg-navy text-photon"
                        : "border-navy/20 bg-studio-bright text-navy hover:border-navy hover:bg-navy hover:text-photon"
                    )}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                          transition={{ duration: 0.16, ease: OORJA_EASE }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Check className="size-3.5 text-phase-y" aria-hidden="true" />
                          <span>Email copied</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                          transition={{ duration: 0.16, ease: OORJA_EASE }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Copy className="size-3.5" aria-hidden="true" />
                          <span>Copy email address</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              }
            />
          </div>

          <div className="h-full md:col-span-2 lg:col-span-1">
            <ClubInfoCard
              className="h-full"
              tabLabel="CAMPUS"
              badge="BIT PATNA"
              title={siteConfig.institute}
              summary={siteConfig.address}
              meta="Department & Student Body"
              tone="navy"
              surface="light"
              action={{
                label: "Campus Portal",
                href: siteConfig.bitPatnaUrl,
                external: true,
              }}
            />
          </div>
        </div>

        {/* Clean Direct Inquiry Form (toggleable from Admin Customizer) */}
        {siteConfig.connectFormEnabled !== false ? (
          <div className="mt-6 sm:mt-8">
            <form
              onSubmit={handleInquirySubmit}
              className="rounded-2xl border border-navy/12 bg-white p-5 shadow-[0_12px_30px_-20px_rgba(0,24,64,0.16)] sm:p-7"
            >
              <div className="flex flex-col justify-between gap-2 border-b border-navy/10 pb-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-navy sm:text-xl">
                    {siteConfig.connectPrimaryHeading || "Send a Note to Oorja Team"}
                  </h3>
                  <p className="text-xs text-slate-ink sm:text-sm">
                    Messages go directly to the live Oorja Admin Inbox for review.
                  </p>
                </div>
                <span className="font-mono text-[11px] font-semibold text-phase-b">
                  INDUCTION · SPARK · EVENTS
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <input
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Full Name"
                  aria-label="Your Full Name"
                  className="min-h-10 rounded-xl border border-navy/15 bg-studio-bright px-3.5 text-sm text-navy placeholder:text-slate-ink/70 focus:border-navy focus:outline-none"
                />
                <input
                  type="text"
                  required
                  minLength={3}
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Email or Roll Number"
                  aria-label="Email or Roll Number"
                  className="min-h-10 rounded-xl border border-navy/15 bg-studio-bright px-3.5 text-sm text-navy placeholder:text-slate-ink/70 focus:border-navy focus:outline-none"
                />
                <select
                  value={batch}
                  onChange={(e) => setSelectedBatch(e.target.value)}
                  aria-label="Your Batch"
                  className="min-h-10 rounded-xl border border-navy/15 bg-studio-bright px-3.5 text-sm text-navy focus:border-navy focus:outline-none"
                >
                  {data.batches.map((b) => (
                    <option key={b.id} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                  <option value="Faculty / Alumni / Guest">
                    Faculty / Alumni / Guest
                  </option>
                </select>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  aria-label="Inquiry Topic"
                  className="min-h-10 rounded-xl border border-navy/15 bg-studio-bright px-3.5 text-sm text-navy focus:border-navy focus:outline-none"
                >
                  {INQUIRY_TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end">
                <textarea
                  required
                  minLength={5}
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message, idea, or club question..."
                  aria-label="Message"
                  className="min-h-16 flex-1 rounded-xl border border-navy/15 bg-studio-bright px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-ink/70 focus:border-navy focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-navy px-6 text-xs font-bold text-photon transition-colors hover:bg-phase-r disabled:opacity-60 touch-manipulation"
                >
                  <Send className="size-3.5" aria-hidden="true" />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>
              </div>

              {inquiryState ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={cn(
                    "mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium",
                    inquiryState.kind === "ok"
                      ? "border-emerald-600/25 bg-emerald-50 text-emerald-900"
                      : "border-amber-600/25 bg-amber-50 text-amber-900"
                  )}
                >
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                    <span>{inquiryState.text}</span>
                  </span>
                  {inquiryState.kind !== "ok" ? (
                    <a
                      href={mailtoFallbackHref}
                      className="inline-flex items-center gap-1 font-mono font-bold text-navy underline underline-offset-4"
                    >
                      <Mail className="size-3.5" aria-hidden="true" />
                      <span>Open Email App</span>
                    </a>
                  ) : null}
                </div>
              ) : null}
            </form>
          </div>
        ) : null}
      </div>
    </section>
  );
}
