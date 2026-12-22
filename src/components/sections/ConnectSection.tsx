"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, CheckCircle2, Copy, Mail, Send } from "lucide-react";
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
      className="relative z-30 overflow-x-clip bg-studio-crosshair py-14 text-navy sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealHeaderBlock
          className="max-w-2xl space-y-2"
          dividerClassName="mt-5 h-px bg-navy/12 sm:mt-6"
        >
          <h2
            id="connect-heading"
            className="font-display text-2xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl"
          >
            {sectionMeta?.heading || "Connect"}
          </h2>
          <p className="text-sm leading-relaxed text-slate-ink text-pretty sm:text-base">
            {sectionMeta?.subtitle ||
              "Follow updates, email the club desk, or visit us on campus."}
          </p>
        </RevealHeaderBlock>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="h-full">
            <ClubInfoCard
              className="h-full"
              tabLabel="Instagram"
              title={siteConfig.instagramHandle}
              summary="Event updates, reels, and highlight drops from campus."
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
              tabLabel="Email"
              title={siteConfig.email}
              summary="Inductions, collaborations, talks, and SPARK submissions."
              tone="gold"
              surface="light"
              action={{
                label: "Compose",
                href: `mailto:${siteConfig.email}`,
              }}
              footerSlot={
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={cn(
                    "inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 font-mono text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-r touch-manipulation",
                    copied
                      ? "border-navy bg-navy text-photon"
                      : "border-navy/15 bg-studio-bright text-navy hover:border-navy hover:bg-navy hover:text-photon"
                  )}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={prefersReduced ? false : { opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
                        transition={{ duration: 0.14, ease: OORJA_EASE }}
                        className="inline-flex items-center gap-1"
                      >
                        <Check className="size-3 text-phase-y" aria-hidden="true" />
                        <span>Copied</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={prefersReduced ? false : { opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
                        transition={{ duration: 0.14, ease: OORJA_EASE }}
                        className="inline-flex items-center gap-1"
                      >
                        <Copy className="size-3" aria-hidden="true" />
                        <span>Copy</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              }
            />
          </div>

          <div className="h-full md:col-span-2 lg:col-span-1">
            <ClubInfoCard
              className="h-full"
              tabLabel="Campus"
              title={siteConfig.institute}
              summary={siteConfig.address}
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

        {/* Direct Inquiry Form (toggleable from Admin Customizer) */}
        {siteConfig.connectFormEnabled !== false ? (
          <div className="mt-5 sm:mt-6">
            <form
              onSubmit={handleInquirySubmit}
              className="rounded-2xl border border-navy/8 bg-white p-5 shadow-[0_10px_28px_-18px_rgba(0,24,64,0.16)] sm:p-6"
            >
              <h3 className="font-display text-lg font-extrabold text-navy sm:text-xl">
                {siteConfig.connectPrimaryHeading || "Send a message"}
              </h3>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-navy">Name</span>
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="min-h-10 w-full rounded-xl border border-navy/15 bg-studio-bright px-3.5 text-sm text-navy placeholder:text-slate-ink/60 focus:border-navy focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-navy">Email or roll no.</span>
                  <input
                    type="text"
                    required
                    minLength={3}
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="name@bitmesra.ac.in"
                    className="min-h-10 w-full rounded-xl border border-navy/15 bg-studio-bright px-3.5 text-sm text-navy placeholder:text-slate-ink/60 focus:border-navy focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-navy">Batch</span>
                  <select
                    value={batch}
                    onChange={(e) => setSelectedBatch(e.target.value)}
                    className="min-h-10 w-full rounded-xl border border-navy/15 bg-studio-bright px-3.5 text-sm text-navy focus:border-navy focus:outline-none"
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
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-navy">Topic</span>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="min-h-10 w-full rounded-xl border border-navy/15 bg-studio-bright px-3.5 text-sm text-navy focus:border-navy focus:outline-none"
                  >
                    {INQUIRY_TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end">
                <label className="block flex-1 space-y-1">
                  <span className="text-xs font-semibold text-navy">Message</span>
                  <textarea
                    required
                    minLength={5}
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message or idea..."
                    className="min-h-16 w-full rounded-xl border border-navy/15 bg-studio-bright px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-ink/60 focus:border-navy focus:outline-none"
                  />
                </label>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-navy px-6 text-xs font-bold text-photon transition-colors hover:bg-phase-r disabled:opacity-60 touch-manipulation"
                >
                  <Send className="size-3.5" aria-hidden="true" />
                  <span>{submitting ? "Sending..." : "Send"}</span>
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
                      <span>Open email app</span>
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
