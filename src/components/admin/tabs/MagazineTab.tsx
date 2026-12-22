"use client";

import { useState } from "react";
import {
  BookOpen,
  ExternalLink,
  FileText,
  Plus,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import { resolveAssetUrl } from "@/context/ClubDataContext";
import type { MagazineHighlight } from "@/types/domain";
import {
  formatFileSize,
  uploadImageAsset,
  uploadPdfAsset,
  type SharedAdminProps,
} from "@/components/admin/adminShared";

export function MagazineTab({
  draft,
  setDraft,
  busy,
  activeApi,
  authToken,
  persistSection,
  notify,
}: SharedAdminProps) {
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const edition = draft.magazine.edition;
  const highlights = draft.magazine.highlights;
  const resolvedPdfUrl = resolveAssetUrl(edition.pdfUrl, activeApi);
  const resolvedCoverUrl = resolveAssetUrl(edition.coverImage, activeApi);

  const handlePdfUpload = async (file: File) => {
    setUploadingPdf(true);
    try {
      const res = await uploadPdfAsset({ file, activeApi, authToken });
      const nextDraft = {
        ...draft,
        magazine: {
          ...draft.magazine,
          edition: {
            ...draft.magazine.edition,
            pdfUrl: res.url,
            pdfName: res.filename,
            pdfSizeBytes: res.sizeBytes,
          },
        },
      };
      setDraft(nextDraft);
      await persistSection(
        nextDraft,
        "/api/content/magazine",
        nextDraft.magazine,
        `Uploaded PDF "${res.filename}" cleanly`
      );
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "PDF upload failed.");
    } finally {
      setUploadingPdf(false);
    }
  };

  const handleCoverUpload = async (file: File) => {
    setUploadingCover(true);
    try {
      const res = await uploadImageAsset({ file, activeApi, authToken });
      setDraft((prev) => ({
        ...prev,
        magazine: {
          ...prev.magazine,
          edition: {
            ...prev.magazine.edition,
            coverImage: res.url,
          },
        },
      }));
      notify("ok", "Cover image uploaded — click Save Magazine to publish.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Cover upload failed.");
    } finally {
      setUploadingCover(false);
    }
  };

  const updateEdition = (patch: Partial<typeof edition>) => {
    setDraft((prev) => ({
      ...prev,
      magazine: {
        ...prev.magazine,
        edition: { ...prev.magazine.edition, ...patch },
      },
    }));
  };

  const updateHighlight = (idx: number, patch: Partial<MagazineHighlight>) => {
    setDraft((prev) => ({
      ...prev,
      magazine: {
        ...prev.magazine,
        highlights: prev.magazine.highlights.map((h, i) =>
          i === idx ? { ...h, ...patch } : h
        ),
      },
    }));
  };

  return (
    <section className="space-y-6 rounded-2xl border border-navy/12 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <BookOpen className="size-5 text-phase-r" aria-hidden="true" />
            <h2 className="font-display text-xl font-extrabold text-navy">
              SPARK Magazine &amp; PDF Issue Studio
            </h2>
          </div>
          <p className="text-xs text-slate-ink">
            Upload your digital magazine PDF so students can read &amp; download directly from
            the homepage.
          </p>
        </div>

        <button
          type="button"
          disabled={busy}
          onClick={() =>
            void persistSection(
              draft,
              "/api/content/magazine",
              draft.magazine,
              "Magazine details saved"
            )
          }
          className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-4 text-xs font-bold text-photon hover:bg-phase-b disabled:opacity-60"
        >
          <Save className="size-4" aria-hidden="true" />
          <span>{busy ? "Saving…" : "Save Magazine"}</span>
        </button>
      </div>

      {/* PDF Upload & Live Preview Panel */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-3 rounded-xl border border-navy/12 bg-studio-bright p-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-extrabold text-navy">
                Digital Issue PDF File
              </h3>
              <p className="text-xs text-slate-ink">
                Upload a `.pdf` (up to 25 MB) or paste an external public PDF URL.
              </p>
            </div>
            <label className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-xl bg-navy px-3.5 text-xs font-bold text-photon transition-colors hover:bg-phase-b">
              <Upload className="size-3.5" aria-hidden="true" />
              <span>{uploadingPdf ? "Uploading PDF…" : "Upload Magazine PDF"}</span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                disabled={uploadingPdf}
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void handlePdfUpload(file);
                  e.target.value = "";
                }}
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="space-y-1 sm:col-span-2">
              <label className="block text-[11px] font-semibold text-slate-ink">
                PDF URL (auto-filled on upload, or paste Google Drive / web PDF link)
              </label>
              <input
                type="text"
                value={edition.pdfUrl || ""}
                onChange={(e) => updateEdition({ pdfUrl: e.target.value })}
                placeholder="/uploads/spark-vol-1.pdf or https://..."
                className="min-h-9 w-full rounded-lg border border-navy/15 bg-white px-3 font-mono text-xs text-navy"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[11px] font-semibold text-slate-ink">
                Download Filename
              </label>
              <input
                type="text"
                value={edition.pdfName || ""}
                onChange={(e) => updateEdition({ pdfName: e.target.value })}
                placeholder="SPARK-Volume-1.pdf"
                className="min-h-9 w-full rounded-lg border border-navy/15 bg-white px-3 text-xs text-navy"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[11px] font-semibold text-slate-ink">
                Page Count / Label (Optional)
              </label>
              <input
                type="text"
                value={edition.pageCountLabel || ""}
                onChange={(e) => updateEdition({ pageCountLabel: e.target.value })}
                placeholder="e.g. 42 Pages"
                className="min-h-9 w-full rounded-lg border border-navy/15 bg-white px-3 text-xs text-navy"
              />
            </div>
          </div>

          {resolvedPdfUrl ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-600/25 bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
              <span className="inline-flex items-center gap-2 font-semibold">
                <FileText className="size-4 shrink-0" aria-hidden="true" />
                <span>
                  PDF Linked{edition.pdfSizeBytes ? ` (${formatFileSize(edition.pdfSizeBytes)})` : ""}
                </span>
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={resolvedPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono font-bold text-navy underline"
                >
                  <span>Preview</span>
                  <ExternalLink className="size-3" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    updateEdition({ pdfUrl: undefined, pdfName: undefined, pdfSizeBytes: undefined })
                  }
                  className="cursor-pointer font-mono font-semibold text-[#9E1320] hover:underline"
                >
                  Remove PDF
                </button>
              </div>
            </div>
          ) : (
            <p className="font-mono text-[11px] text-slate-ink/80">
              No PDF attached yet — once uploaded or pasted, &ldquo;Read PDF&rdquo; and
              &ldquo;Download PDF&rdquo; buttons appear on the live Magazine showcase.
            </p>
          )}
        </div>

        {/* Cover Image Preview + Upload */}
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-navy/12 bg-studio-bright p-4 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-extrabold text-navy">
              Issue Cover Artwork
            </h3>
            <label className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-navy/15 bg-white px-3 text-xs font-semibold text-navy hover:bg-navy hover:text-photon">
              <Upload className="size-3.5" aria-hidden="true" />
              <span>{uploadingCover ? "Uploading…" : "Change Image"}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                disabled={uploadingCover}
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void handleCoverUpload(file);
                  e.target.value = "";
                }}
              />
            </label>
          </div>

          <div className="flex justify-center rounded-lg border border-navy/10 bg-white p-3">
            {resolvedCoverUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={resolvedCoverUrl}
                alt={edition.title}
                className="max-h-36 w-auto rounded object-contain"
              />
            ) : null}
          </div>

          <input
            type="text"
            value={edition.coverImage}
            onChange={(e) => updateEdition({ coverImage: e.target.value })}
            aria-label="Cover image path or URL"
            className="min-h-8 w-full rounded-lg border border-navy/15 bg-white px-2.5 font-mono text-xs text-navy"
          />
        </div>
      </div>

      {/* Edition Metadata */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {(
          [
            ["title", "Issue Title"],
            ["subtitle", "Subtitle"],
            ["launchDate", "Launch Date"],
            ["venue", "Launch Venue"],
          ] as const
        ).map(([field, label]) => (
          <div key={field} className="space-y-1">
            <label className="block text-[11px] font-semibold text-slate-ink">
              {label}
            </label>
            <input
              type="text"
              value={edition[field]}
              onChange={(e) => updateEdition({ [field]: e.target.value })}
              className="min-h-9 w-full rounded-lg border border-navy/15 bg-studio-bright px-3 text-sm text-navy"
            />
          </div>
        ))}

        <div className="space-y-1 sm:col-span-2">
          <label className="block text-[11px] font-semibold text-slate-ink">
            Issue Description
          </label>
          <textarea
            rows={2}
            value={edition.description}
            onChange={(e) => updateEdition({ description: e.target.value })}
            className="w-full rounded-lg border border-navy/15 bg-studio-bright px-3 py-2 text-sm text-navy"
          />
        </div>
      </div>

      {/* Highlight Articles */}
      <div className="space-y-3 border-t border-navy/10 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-base font-extrabold text-navy">
            Featured Article Highlights ({highlights.length})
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
                      badge: "ARTICLE",
                      title: "New Feature Article",
                      summary: "Brief summary of this student feature or spread.",
                      meta: "Author · Section",
                    },
                  ],
                },
              }))
            }
            className="inline-flex min-h-8 cursor-pointer items-center gap-1 rounded-lg border border-navy/15 bg-studio-bright px-3 text-xs font-semibold text-navy hover:bg-navy/5"
          >
            <Plus className="size-3.5" aria-hidden="true" />
            <span>Add Article Slot</span>
          </button>
        </div>

        {highlights.map((h, idx) => (
          <div
            key={h.id}
            className="rounded-xl border border-navy/12 bg-studio-bright p-4 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={h.tag}
                  onChange={(e) => updateHighlight(idx, { tag: e.target.value })}
                  className="min-h-8 w-32 rounded-lg border border-navy/15 bg-white px-2.5 font-mono text-xs font-bold text-navy"
                />
                <input
                  type="text"
                  value={h.badge}
                  onChange={(e) => updateHighlight(idx, { badge: e.target.value })}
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
                      highlights: prev.magazine.highlights.filter((_, i) => i !== idx),
                    },
                  }))
                }
                aria-label="Remove highlight"
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-navy/15 bg-white text-slate-ink hover:text-phase-r"
              >
                <Trash2 className="size-3.5" aria-hidden="true" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <input
                type="text"
                value={h.title}
                onChange={(e) => updateHighlight(idx, { title: e.target.value })}
                className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-sm font-bold text-navy"
              />
              <input
                type="text"
                value={h.meta}
                onChange={(e) => updateHighlight(idx, { meta: e.target.value })}
                className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-xs text-navy"
              />
            </div>
            <textarea
              rows={2}
              value={h.summary}
              onChange={(e) => updateHighlight(idx, { summary: e.target.value })}
              className="w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-xs text-slate-ink"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
