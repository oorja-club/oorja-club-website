"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Download, ExternalLink, FileText, X } from "lucide-react";

interface PdfReaderModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  pdfUrl: string;
  openUrl?: string;
  downloadUrl: string;
  fileName?: string;
}

/**
 * Accessible PDF issue reader dialog mounted via document.body portal
 * so it sits above fixed site navigation and includes mobile native open fallback.
 */
export function PdfReaderModal({
  open,
  onClose,
  title,
  pdfUrl,
  openUrl,
  downloadUrl,
  fileName,
}: PdfReaderModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-void/85 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${title} PDF Reader`}
        onClick={(e) => e.stopPropagation()}
        className="flex h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/18 bg-[#071129] text-photon shadow-2xl"
      >
        {/* Reader Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 bg-[#0A1736] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-phase-r/20 text-[#FCA5A5]">
              <FileText className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="truncate font-display text-sm font-extrabold text-photon sm:text-base">
                {title}
              </h3>
              {fileName ? (
                <p className="truncate font-mono text-[11px] text-mist/80">{fileName}</p>
              ) : null}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={downloadUrl}
              download={fileName || "spark-magazine.pdf"}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-phase-y px-3.5 font-mono text-xs font-bold text-void transition-colors hover:bg-photon"
            >
              <Download className="size-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <a
              href={openUrl || pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-3.5 font-mono text-xs font-semibold text-photon transition-colors hover:border-phase-y hover:text-phase-y"
            >
              <ExternalLink className="size-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Open Tab</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close magazine PDF reader"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/8 text-photon transition-colors hover:bg-phase-r hover:border-phase-r"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Stage */}
        <div className="relative flex-1 bg-[#030A1C]">
          <iframe
            src={`${pdfUrl}#view=FitH`}
            title={`${title} Document Viewer`}
            className="size-full border-0"
          />
          <div className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-center sm:hidden">
            <a
              href={openUrl || pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto inline-flex min-h-10 items-center gap-2 rounded-full bg-navy/95 px-4 py-2 font-mono text-xs font-bold text-photon shadow-lg ring-1 ring-white/20"
            >
              <ExternalLink className="size-3.5 text-phase-y" aria-hidden="true" />
              <span>Tap to Open Native PDF View</span>
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
