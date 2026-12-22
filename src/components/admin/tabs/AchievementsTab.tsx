"use client";

import { ArrowDown, ArrowUp, Award, Plus, Save, Star, Trash2, Upload } from "lucide-react";
import { resolveAssetUrl } from "@/context/ClubDataContext";
import type { AchievementItem } from "@/types/domain";
import { uploadImageAsset, type SharedAdminProps } from "@/components/admin/adminShared";
import { cn } from "@/lib/cn";

export function AchievementsTab({
  draft,
  setDraft,
  busy,
  activeApi,
  authToken,
  persistSection,
  notify,
}: SharedAdminProps) {
  const list = draft.achievements;

  const updateItem = (idx: number, patch: Partial<AchievementItem>) => {
    setDraft((prev) => ({
      ...prev,
      achievements: prev.achievements.map((a, i) =>
        i === idx ? { ...a, ...patch } : a
      ),
    }));
  };

  const moveItem = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= list.length) return;
    const copy = [...list];
    const [picked] = copy.splice(idx, 1);
    copy.splice(target, 0, picked);
    setDraft((prev) => ({ ...prev, achievements: copy }));
  };

  const handlePhotoUpload = async (idx: number, file: File) => {
    try {
      const res = await uploadImageAsset({ file, activeApi, authToken });
      updateItem(idx, { imageSrc: res.url });
      notify("ok", "Photo attached — click Save Milestones to publish.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Upload failed.");
    }
  };

  return (
    <section className="space-y-5 rounded-2xl border border-navy/12 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Award className="size-5 text-phase-r" aria-hidden="true" />
            <h2 className="font-display text-xl font-extrabold text-navy">
              Achievements &amp; Milestones ({list.length})
            </h2>
          </div>
          <p className="text-xs text-slate-ink">
            Highlight awards, workshops, and showcase builds — optionally attach event photos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setDraft((prev) => ({
                ...prev,
                achievements: [
                  ...prev.achievements,
                  {
                    id: `ach-${Date.now().toString(36)}`,
                    tag: `MILESTONE ${String(prev.achievements.length + 1).padStart(2, "0")}`,
                    dateBadge: "NEW MILESTONE",
                    title: "New Club Achievement",
                    summary: "Describe the milestone, turnout, or campus award.",
                    metric: "BIT Patna Highlight",
                    tone: "gold",
                  },
                ],
              }))
            }
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-navy/15 bg-studio-bright px-3.5 text-xs font-bold text-navy hover:bg-navy/5"
          >
            <Plus className="size-4" aria-hidden="true" />
            <span>Add Milestone</span>
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={() =>
              void persistSection(
                draft,
                "/api/content/achievements",
                { achievements: list },
                "Achievements updated"
              )
            }
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-4 text-xs font-bold text-photon hover:bg-phase-b disabled:opacity-60"
          >
            <Save className="size-4" aria-hidden="true" />
            <span>{busy ? "Saving…" : "Save Milestones"}</span>
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {list.map((item, idx) => {
          const resolvedImg = resolveAssetUrl(item.imageSrc, activeApi);
          return (
            <div
              key={item.id}
              className="rounded-xl border border-navy/12 bg-studio-bright p-4 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={item.tag}
                    onChange={(e) => updateItem(idx, { tag: e.target.value })}
                    className="min-h-8 w-36 rounded-lg border border-navy/15 bg-white px-2.5 font-mono text-xs font-bold text-navy"
                  />
                  <input
                    type="text"
                    value={item.dateBadge}
                    onChange={(e) => updateItem(idx, { dateBadge: e.target.value })}
                    className="min-h-8 w-36 rounded-lg border border-navy/15 bg-white px-2.5 font-mono text-xs text-navy"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        achievements: prev.achievements.map((a, i) => ({
                          ...a,
                          featured: i === idx ? !item.featured : false,
                        })),
                      }))
                    }
                    className={cn(
                      "inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-xs font-bold transition-colors",
                      item.featured
                        ? "border-phase-r/40 bg-red-50 text-[#9E1320]"
                        : "border-navy/15 bg-white text-slate-ink"
                    )}
                  >
                    <Star className="size-3.5" aria-hidden="true" />
                    <span>{item.featured ? "Featured Spotlight" : "Set Featured"}</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, -1)}
                    aria-label="Move milestone up"
                    className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-navy/15 bg-white text-navy disabled:opacity-40"
                  >
                    <ArrowUp className="size-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === list.length - 1}
                    onClick={() => moveItem(idx, 1)}
                    aria-label="Move milestone down"
                    className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-navy/15 bg-white text-navy disabled:opacity-40"
                  >
                    <ArrowDown className="size-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        achievements: prev.achievements.filter((_, i) => i !== idx),
                      }))
                    }
                    aria-label="Remove achievement"
                    className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-navy/15 bg-white text-slate-ink hover:text-phase-r"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) => updateItem(idx, { title: e.target.value })}
                  placeholder="Achievement title"
                  className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-sm font-bold text-navy sm:col-span-2"
                />
                <input
                  type="text"
                  value={item.metric}
                  onChange={(e) => updateItem(idx, { metric: e.target.value })}
                  placeholder="Metric / Footer label"
                  className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-sm text-navy"
                />
              </div>

              <textarea
                rows={2}
                value={item.summary}
                onChange={(e) => updateItem(idx, { summary: e.target.value })}
                className="w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-xs text-slate-ink"
              />

              {/* Optional Image Upload per Milestone */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {resolvedImg ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={resolvedImg}
                    alt={item.title}
                    className="h-12 w-20 rounded-lg border border-navy/15 object-cover"
                  />
                ) : null}
                <label className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-navy/15 bg-white px-3 text-xs font-semibold text-navy hover:bg-navy hover:text-photon">
                  <Upload className="size-3.5" aria-hidden="true" />
                  <span>{resolvedImg ? "Change Photo" : "Attach Event Photo"}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) void handlePhotoUpload(idx, f);
                      e.target.value = "";
                    }}
                  />
                </label>
                {item.imageSrc ? (
                  <button
                    type="button"
                    onClick={() => updateItem(idx, { imageSrc: undefined })}
                    className="cursor-pointer text-xs font-semibold text-[#9E1320] hover:underline"
                  >
                    Remove Photo
                  </button>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
