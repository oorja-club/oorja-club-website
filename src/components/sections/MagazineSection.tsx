"use client";

import { useCallback, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight, BookOpen, Download, FileText, Mail } from "lucide-react";
import {
  resolveAssetUrl,
  resolveDownloadUrl,
  useClubData,
} from "@/context/ClubDataContext";
import { remapRange } from "@/engine/scrollMath";
import { useScrollDrive } from "@/engine/scrollPhysics";
import { ClubInfoCard } from "@/components/cards/ClubInfoCard";
import { RevealHeaderBlock } from "@/components/motion/MotionPrimitives";
import { PdfReaderModal } from "@/components/sections/PdfReaderModal";

function normalizePdfLinks(rawUrl: string | undefined, rawDownloadUrl: string | undefined) {
  if (!rawUrl) return { viewUrl: undefined, openUrl: undefined, dlUrl: undefined };
  const driveMatch = rawUrl.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (driveMatch) {
    const id = driveMatch[1];
    return {
      viewUrl: `https://drive.google.com/file/d/${id}/preview`,
      openUrl: `https://drive.google.com/file/d/${id}/view`,
      dlUrl: `https://drive.google.com/uc?export=download&id=${id}`,
    };
  }
  return {
    viewUrl: rawUrl,
    openUrl: rawUrl,
    dlUrl: rawDownloadUrl || rawUrl,
  };
}

function formatBytesLabel(bytes?: number): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function MagazineSection() {
  const prefersReduced = useReducedMotion();
  const { data, apiUrl } = useClubData();
  const sectionMeta = data.siteConfig.sections?.magazine;
  const edition = data.magazine.edition;
  const highlights = data.magazine.highlights;
  const siteConfig = data.siteConfig;

  const [readerOpen, setReaderOpen] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const coverPlateRef = useRef<HTMLDivElement>(null);

  const onFrame = useCallback((progress: number) => {
    const node = coverPlateRef.current;
    if (!node) return;
    const translateY = remapRange(progress, 0.15, 0.85, 8, -8, true);
    node.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
  }, []);

  useScrollDrive(sectionRef, onFrame, { speed: 9, fallbackProgress: 0.5 });

  if (sectionMeta && sectionMeta.visible === false) return null;

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    edition.ctaEmailSubject
  )}`;

  const coverSrc = resolveAssetUrl(edition.coverImage, apiUrl) || "";
  const rawPdfUrl = resolveAssetUrl(edition.pdfUrl, apiUrl);
  const rawPdfDownloadUrl = resolveDownloadUrl(edition.pdfUrl, apiUrl);
  const { viewUrl: pdfViewUrl, openUrl: pdfOpenUrl, dlUrl: pdfDownloadUrl } =
    normalizePdfLinks(rawPdfUrl, rawPdfDownloadUrl);
  const pdfSize = formatBytesLabel(edition.pdfSizeBytes);

  return (
    <section
      ref={sectionRef}
      id="magazine"
      aria-labelledby="magazine-heading"
      className="relative z-30 overflow-x-clip border-t border-white/10 bg-void py-14 text-photon sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-8">
          {/* Header renders first on mobile/tablet, top-right on desktop */}
          <RevealHeaderBlock
            containerClassName="order-1 lg:col-span-7 lg:col-start-6 lg:row-start-1"
            className="space-y-2.5 sm:space-y-3"
            dividerClassName="mt-5 h-px bg-white/12 sm:mt-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-phase-y/30 bg-phase-y/10 px-3 py-1 font-mono text-[11px] font-bold text-phase-y">
              <BookOpen className="size-3.5" aria-hidden="true" />
              <span>OFFICIAL PUBLICATION</span>
            </div>
            <h2
              id="magazine-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-photon text-balance sm:text-4xl lg:text-5xl"
            >
              {sectionMeta?.heading || edition.title}
            </h2>
            <p className="text-sm leading-relaxed text-mist text-pretty sm:text-base lg:text-lg">
              {sectionMeta?.subtitle ||
                `${edition.subtitle} — student writing across energy systems, campus builds, design craft, and inaugural launch reflections.`}
            </p>
          </RevealHeaderBlock>

          {/* Editorial SPARK Showcase Stand with integrated PDF Actions */}
          <div className="order-2 sm:mx-auto sm:w-full sm:max-w-md lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:sticky lg:top-24">
            <div
              ref={coverPlateRef}
              style={{
                willChange: prefersReduced ? "auto" : "transform",
              }}
              className="overflow-hidden rounded-2xl border border-white/14 bg-[#09152E] p-5 text-photon shadow-[0_24px_52px_-24px_rgba(0,0,0,0.75)] sm:p-6"
            >
              <div className="flex flex-col gap-4">
                <div className="h-0.5 w-full rounded-full bg-gradient-to-r from-phase-r via-phase-y to-arc-blue" />

                <div className="flex items-center justify-between gap-2 border-b border-white/12 pb-3 font-mono text-[11px] font-bold tracking-wider tabular-nums">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-2.5 py-0.5 text-[#FDE68A]">
                    <span className="size-1.5 rounded-full bg-phase-r" aria-hidden="true" />
                    <span>{pdfViewUrl ? "PDF READY" : "EDITION SHOWCASE"}</span>
                  </span>
                  <span className="text-[#9FB4D6]">{edition.launchDate.toUpperCase()}</span>
                </div>

                {/* Clean Cover Frame matching studio paper background without double edges */}
                <div className="relative flex justify-center overflow-hidden rounded-xl border border-white/15 bg-white p-5 sm:p-6">
                  {/* Supports both static brand art and uploaded issue artwork */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={coverSrc}
                    alt={`${edition.title} Cover Artwork`}
                    className="h-auto max-h-56 w-auto max-w-[230px] object-contain"
                  />
                </div>

                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-[#9FC1F5]">
                    {edition.venue.toUpperCase()}
                    {edition.pageCountLabel ? ` · ${edition.pageCountLabel.toUpperCase()}` : ""}
                  </p>
                  <h3 className="font-display text-xl font-extrabold text-photon text-balance sm:text-2xl">
                    {edition.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#C7D6EE] text-pretty sm:text-sm">
                    {edition.description}
                  </p>
                </div>

                {/* PDF Metadata Strip when an issue PDF is uploaded */}
                {pdfViewUrl ? (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-phase-y/25 bg-phase-y/10 px-3.5 py-2.5 text-xs">
                    <div className="flex min-w-0 items-center gap-2 text-[#FDE68A]">
                      <FileText className="size-4 shrink-0" aria-hidden="true" />
                      <span className="truncate font-mono font-semibold">
                        {edition.pdfName || "Digital Issue PDF"}
                      </span>
                    </div>
                    {pdfSize ? (
                      <span className="shrink-0 rounded bg-void/40 px-2 py-0.5 font-mono text-[10px] font-bold text-photon tabular-nums">
                        {pdfSize}
                      </span>
                    ) : null}
                  </div>
                ) : null}

                {/* Actions: Read + Download when PDF exists, plus Contribute/Instagram */}
                <div className="flex flex-col gap-2.5 border-t border-white/12 pt-4">
                  {pdfViewUrl ? (
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setReaderOpen(true)}
                        className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-phase-y px-4 text-xs font-extrabold tracking-wide text-void transition-colors hover:bg-photon touch-manipulation"
                      >
                        <BookOpen className="size-4" aria-hidden="true" />
                        <span>Read PDF</span>
                      </button>
                      <a
                        href={pdfDownloadUrl}
                        download={edition.pdfName || "spark-magazine.pdf"}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/8 px-4 text-xs font-bold text-photon transition-colors hover:border-phase-y hover:text-phase-y touch-manipulation"
                      >
                        <Download className="size-4" aria-hidden="true" />
                        <span>Download PDF</span>
                      </a>
                    </div>
                  ) : null}

                  <div className="flex flex-row flex-wrap gap-2.5">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-full bg-photon px-4 text-xs font-extrabold tracking-wide text-navy transition-colors hover:bg-phase-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-y touch-manipulation"
                    >
                      <Mail className="size-3.5" aria-hidden="true" />
                      <span>Contribute / Request</span>
                    </a>
                    <a
                      href={siteConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-white/22 bg-white/6 px-4 text-xs font-bold text-photon transition-colors hover:border-phase-y hover:text-phase-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-phase-y touch-manipulation"
                    >
                      <span>Launch Reel</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Highlights Stack: swipe rail on mobile, 2-col tablet, single stack desktop */}
          <div className="order-3 space-y-2 lg:col-span-7 lg:col-start-6 lg:row-start-2">
            <div className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-1">
              {highlights.map((highlight, idx) => (
                <div
                  key={highlight.id}
                  className={
                    idx === 2
                      ? "w-[82vw] max-w-[310px] shrink-0 snap-start sm:col-span-2 sm:w-auto sm:max-w-none lg:col-span-1"
                      : "w-[82vw] max-w-[310px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                  }
                >
                  <ClubInfoCard
                    className="h-full"
                    tabLabel={highlight.tag}
                    badge={highlight.badge}
                    title={highlight.title}
                    summary={highlight.summary}
                    meta={highlight.meta}
                    tone={idx === 0 ? "red" : idx === 1 ? "gold" : "navy"}
                    surface="dark"
                  />
                </div>
              ))}
            </div>
            {highlights.length > 1 ? (
              <p className="font-mono text-[11px] text-mist sm:hidden">
                Swipe article highlights →
              </p>
            ) : null}
          </div>
        </div>
      </div>

      {pdfViewUrl ? (
        <PdfReaderModal
          open={readerOpen}
          onClose={() => setReaderOpen(false)}
          title={edition.title}
          pdfUrl={pdfViewUrl}
          openUrl={pdfOpenUrl || pdfViewUrl}
          downloadUrl={pdfDownloadUrl || pdfOpenUrl || pdfViewUrl}
          fileName={edition.pdfName}
        />
      ) : null}
    </section>
  );
}
