"use client";

import { ArrowDown, ArrowUp, Bell, Eye, EyeOff, Pin, Plus, Save, Trash2 } from "lucide-react";
import type { AnnouncementCategory, ClubAnnouncement } from "@/types/domain";
import type { SharedAdminProps } from "@/components/admin/adminShared";
import { cn } from "@/lib/cn";

const CATEGORIES: AnnouncementCategory[] = [
  "Event",
  "Recruitment",
  "Workshop",
  "Magazine",
  "Notice",
];

export function AnnouncementsTab({
  draft,
  setDraft,
  busy,
  persistSection,
}: SharedAdminProps) {
  const list = draft.announcements || [];

  const updateItem = (idx: number, patch: Partial<ClubAnnouncement>) => {
    setDraft((prev) => ({
      ...prev,
      announcements: (prev.announcements || []).map((a, i) =>
        i === idx ? { ...a, ...patch } : a
      ),
    }));
  };

  const addAnnouncement = () => {
    const newItem: ClubAnnouncement = {
      id: `ann-${Date.now().toString(36)}`,
      title: "New Club Announcement",
      summary: "Share event timing, venue details, or registration instructions here.",
      category: "Event",
      dateLabel: "UPCOMING",
      ctaLabel: "Register / Reach Out",
      ctaUrl: "#connect",
      pinned: list.length === 0,
      active: true,
      tone: "red",
      createdAt: new Date().toISOString(),
    };
    setDraft((prev) => ({
      ...prev,
      announcements: [newItem, ...(prev.announcements || [])],
    }));
  };

  const moveItem = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= list.length) return;
    const copy = [...list];
    const [picked] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, picked);
    setDraft((prev) => ({ ...prev, announcements: copy }));
  };

  const saveAll = () =>
    void persistSection(
      draft,
      "/api/content/announcements",
      { announcements: list },
      "Announcements published cleanly"
    );

  return (
    <section className="space-y-5 rounded-2xl border border-navy/12 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Bell className="size-5 text-phase-r" aria-hidden="true" />
            <h2 className="font-display text-xl font-extrabold text-navy">
              Announcements &amp; Campus Notices ({list.length})
            </h2>
          </div>
          <p className="text-xs text-slate-ink">
            Create notices anytime. Pin an announcement to show it in the top Hero banner
            as well as the live Notice Board.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={addAnnouncement}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-navy/18 bg-studio-bright px-3.5 text-xs font-bold text-navy transition-colors hover:bg-navy/5"
          >
            <Plus className="size-4" aria-hidden="true" />
            <span>New Announcement</span>
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={saveAll}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-4 text-xs font-bold text-photon transition-colors hover:bg-phase-b disabled:opacity-60"
          >
            <Save className="size-4" aria-hidden="true" />
            <span>{busy ? "Saving…" : "Save & Publish"}</span>
          </button>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="rounded-xl border border-dashed border-navy/20 bg-studio-bright p-8 text-center space-y-3">
          <p className="text-sm font-semibold text-navy">
            No announcements created yet.
          </p>
          <p className="text-xs text-slate-ink">
            Click &ldquo;New Announcement&rdquo; above to post your first campus update or event alert.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {list.map((item, idx) => (
            <div
              key={item.id}
              className={cn(
                "rounded-xl border p-4 space-y-4 transition-colors",
                item.active
                  ? "border-navy/15 bg-studio-bright"
                  : "border-dashed border-navy/20 bg-slate-50 opacity-80"
              )}
            >
              {/* Top Control Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateItem(idx, { active: !item.active })}
                    className={cn(
                      "inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-xs font-bold transition-colors",
                      item.active
                        ? "border-emerald-600/30 bg-emerald-50 text-emerald-800"
                        : "border-navy/15 bg-white text-slate-ink"
                    )}
                  >
                    {item.active ? (
                      <Eye className="size-3.5" aria-hidden="true" />
                    ) : (
                      <EyeOff className="size-3.5" aria-hidden="true" />
                    )}
                    <span>{item.active ? "Visible on Site" : "Hidden Draft"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        announcements: (prev.announcements || []).map((a, i) => ({
                          ...a,
                          pinned: i === idx ? !item.pinned : item.pinned ? a.pinned : false,
                        })),
                      }))
                    }
                    className={cn(
                      "inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-xs font-bold transition-colors",
                      item.pinned
                        ? "border-phase-r/40 bg-red-50 text-[#9E1320]"
                        : "border-navy/15 bg-white text-slate-ink hover:text-navy"
                    )}
                  >
                    <Pin className="size-3.5" aria-hidden="true" />
                    <span>{item.pinned ? "Pinned to Hero" : "Pin to Hero"}</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, -1)}
                    aria-label="Move announcement up"
                    className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-navy/15 bg-white text-navy disabled:opacity-40"
                  >
                    <ArrowUp className="size-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === list.length - 1}
                    onClick={() => moveItem(idx, 1)}
                    aria-label="Move announcement down"
                    className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-navy/15 bg-white text-navy disabled:opacity-40"
                  >
                    <ArrowDown className="size-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        announcements: (prev.announcements || []).filter(
                          (_, i) => i !== idx
                        ),
                      }))
                    }
                    aria-label="Delete announcement"
                    className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-navy/15 bg-white text-slate-ink hover:border-phase-r hover:text-phase-r"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Fields */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-1 sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-ink">
                    Announcement Title
                  </label>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => updateItem(idx, { title: e.target.value })}
                    placeholder="e.g. OORJA '27 Inductions Open"
                    className="min-h-9 w-full rounded-lg border border-navy/15 bg-white px-3 text-sm font-bold text-navy"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-slate-ink">
                    Category
                  </label>
                  <select
                    value={item.category}
                    onChange={(e) =>
                      updateItem(idx, { category: e.target.value as AnnouncementCategory })
                    }
                    className="min-h-9 w-full rounded-lg border border-navy/15 bg-white px-3 text-xs font-semibold text-navy"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-slate-ink">
                    Date / Status Stamp
                  </label>
                  <input
                    type="text"
                    value={item.dateLabel}
                    onChange={(e) => updateItem(idx, { dateLabel: e.target.value })}
                    placeholder="e.g. 25 JAN 2027"
                    className="min-h-9 w-full rounded-lg border border-navy/15 bg-white px-3 font-mono text-xs text-navy"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2 lg:col-span-4">
                  <label className="block text-[11px] font-semibold text-slate-ink">
                    Summary / Details
                  </label>
                  <textarea
                    rows={2}
                    value={item.summary}
                    onChange={(e) => updateItem(idx, { summary: e.target.value })}
                    className="w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-xs text-slate-ink"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-slate-ink">
                    Button Label (Optional)
                  </label>
                  <input
                    type="text"
                    value={item.ctaLabel || ""}
                    onChange={(e) => updateItem(idx, { ctaLabel: e.target.value })}
                    placeholder="e.g. Register Now"
                    className="min-h-9 w-full rounded-lg border border-navy/15 bg-white px-3 text-xs text-navy"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-ink">
                    Button Link (`#connect`, `#magazine`, or full URL)
                  </label>
                  <input
                    type="text"
                    value={item.ctaUrl || ""}
                    onChange={(e) => updateItem(idx, { ctaUrl: e.target.value })}
                    placeholder="#connect or https://..."
                    className="min-h-9 w-full rounded-lg border border-navy/15 bg-white px-3 font-mono text-xs text-navy"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-slate-ink">
                    Accent Dot Color
                  </label>
                  <select
                    value={item.tone}
                    onChange={(e) =>
                      updateItem(idx, {
                        tone: e.target.value as "red" | "gold" | "blue",
                      })
                    }
                    className="min-h-9 w-full rounded-lg border border-navy/15 bg-white px-3 text-xs text-navy"
                  >
                    <option value="red">Signal Red</option>
                    <option value="gold">Electric Gold</option>
                    <option value="blue">Cobalt Blue</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
