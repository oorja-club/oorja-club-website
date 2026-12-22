"use client";

import { useMemo, useState } from "react";
import { GraduationCap, Layers, Plus, Save, Search, Trash2, Upload, Users } from "lucide-react";
import { CLUB_WINGS_LIST } from "@/content/team";
import { resolveAssetUrl } from "@/context/ClubDataContext";
import type { ClubBatch, ClubMemberProfile, ClubWingName } from "@/types/domain";
import {
  deriveInitials,
  uploadImageAsset,
  type PeopleAdminProps,
} from "@/components/admin/adminShared";
import { cn } from "@/lib/cn";

export function PeopleTab({
  draft,
  setDraft,
  busy,
  activeApi,
  authToken,
  persistSection,
  notify,
  onSaveBatch,
  onDeleteBatch,
  onSaveMember,
  onDeleteMember,
}: PeopleAdminProps) {
  const [subTab, setSubTab] = useState<"members" | "batches" | "mentors">("members");
  const [editingMember, setEditingMember] = useState<ClubMemberProfile | null>(null);
  const [memberSearch, setMemberSearch] = useState("");
  const [newBatchForm, setNewBatchForm] = useState({
    name: "",
    subtitle: "",
    status: "Active",
  });

  const sortedBatches = useMemo(
    () => [...draft.batches].sort((a, b) => a.order - b.order),
    [draft.batches]
  );

  const filteredMembers = useMemo(() => {
    const q = memberSearch.trim().toLowerCase();
    if (!q) return draft.members;
    return draft.members.filter((m) =>
      `${m.name} ${m.role} ${m.wing} ${m.batch}`.toLowerCase().includes(q)
    );
  }, [draft.members, memberSearch]);

  const startNewMember = () =>
    setEditingMember({
      id: "",
      name: "",
      initials: "",
      role: "Member",
      wing: "Technical & Innovation",
      batch: sortedBatches[0]?.name || "Batch 2K25",
      detail: "",
      handle: "Oorja Wing",
      accent: "blue",
      tier: "member",
    });

  const handlePhotoUpload = async (file: File) => {
    if (!editingMember) return;
    try {
      const res = await uploadImageAsset({ file, activeApi, authToken });
      setEditingMember({ ...editingMember, photoSrc: res.url });
      notify("ok", "Member photo ready — click Save Member to publish.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Upload failed.");
    }
  };

  return (
    <div className="space-y-5">
      {/* Sub-navigation bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy/12 bg-white p-3 shadow-xs">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "members" as const, label: `Members & Core (${draft.members.length})`, icon: Users },
            { id: "batches" as const, label: `Batches (${draft.batches.length})`, icon: Layers },
            { id: "mentors" as const, label: `Faculty Mentors (${draft.mentors.length})`, icon: GraduationCap },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSubTab(item.id)}
                className={cn(
                  "inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-xl px-3.5 text-xs font-bold transition-colors",
                  subTab === item.id
                    ? "bg-navy text-photon"
                    : "bg-studio-bright text-slate-ink hover:bg-navy/5 hover:text-navy"
                )}
              >
                <Icon className="size-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* MEMBERS & CORE TEAM */}
      {subTab === "members" ? (
        <section className="space-y-4 rounded-2xl border border-navy/12 bg-white p-5 shadow-xs sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-xl font-extrabold text-navy">
                Club Members &amp; Core Leadership
              </h2>
              <p className="text-xs text-slate-ink">
                Assign members to any batch cohort and mark senior leads as Core Team.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-56">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-slate-ink/70"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={memberSearch}
                  onChange={(e) => setMemberSearch(e.target.value)}
                  placeholder="Filter name, batch, wing…"
                  className="min-h-9 w-full rounded-xl border border-navy/15 bg-studio-bright pl-8 pr-3 text-xs text-navy"
                />
              </div>
              <button
                type="button"
                onClick={startNewMember}
                className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-4 text-xs font-bold text-photon hover:bg-phase-b"
              >
                <Plus className="size-3.5" aria-hidden="true" />
                <span>Add Member</span>
              </button>
            </div>
          </div>

          {editingMember ? (
            <div className="space-y-4 rounded-xl border-2 border-navy/20 bg-studio-bright p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-extrabold text-navy">
                  {editingMember.id ? `Edit ${editingMember.name}` : "Add New Club Member"}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingMember(null)}
                  className="cursor-pointer text-xs font-bold text-slate-ink hover:text-phase-r"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-slate-ink">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={editingMember.name}
                    onChange={(e) =>
                      setEditingMember({
                        ...editingMember,
                        name: e.target.value,
                        initials:
                          editingMember.id && editingMember.initials
                            ? editingMember.initials
                            : deriveInitials(e.target.value),
                      })
                    }
                    className="min-h-9 w-full rounded-lg border border-navy/15 bg-white px-3 text-sm text-navy"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-slate-ink">
                    Role / Title
                  </label>
                  <input
                    type="text"
                    value={editingMember.role}
                    onChange={(e) =>
                      setEditingMember({ ...editingMember, role: e.target.value })
                    }
                    className="min-h-9 w-full rounded-lg border border-navy/15 bg-white px-3 text-sm text-navy"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-slate-ink">
                    Batch Cohort
                  </label>
                  <select
                    value={editingMember.batch}
                    onChange={(e) =>
                      setEditingMember({ ...editingMember, batch: e.target.value })
                    }
                    className="min-h-9 w-full rounded-lg border border-navy/15 bg-white px-3 text-sm text-navy"
                  >
                    {sortedBatches.map((b) => (
                      <option key={b.id} value={b.name}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-slate-ink">
                    Wing
                  </label>
                  <select
                    value={editingMember.wing}
                    onChange={(e) =>
                      setEditingMember({
                        ...editingMember,
                        wing: e.target.value as ClubWingName,
                      })
                    }
                    className="min-h-9 w-full rounded-lg border border-navy/15 bg-white px-3 text-sm text-navy"
                  >
                    {CLUB_WINGS_LIST.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-slate-ink">
                    Placement Tier
                  </label>
                  <select
                    value={editingMember.tier}
                    onChange={(e) =>
                      setEditingMember({
                        ...editingMember,
                        tier: e.target.value as "core" | "member",
                      })
                    }
                    className="min-h-9 w-full rounded-lg border border-navy/15 bg-white px-3 text-sm text-navy"
                  >
                    <option value="core">Core Team + Batch Directory</option>
                    <option value="member">Batch Member Only</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-slate-ink">
                    Badge / Social Handle
                  </label>
                  <input
                    type="text"
                    value={editingMember.handle}
                    onChange={(e) =>
                      setEditingMember({ ...editingMember, handle: e.target.value })
                    }
                    className="min-h-9 w-full rounded-lg border border-navy/15 bg-white px-3 text-sm text-navy"
                  />
                </div>
              </div>

              <textarea
                rows={2}
                value={editingMember.detail}
                onChange={(e) =>
                  setEditingMember({ ...editingMember, detail: e.target.value })
                }
                placeholder="Short member bio, wing focus, or project responsibilities…"
                className="w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-sm text-navy"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-navy/18 bg-white px-3 text-xs font-semibold text-navy hover:bg-navy hover:text-photon">
                    <Upload className="size-3.5" aria-hidden="true" />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void handlePhotoUpload(f);
                        e.target.value = "";
                      }}
                    />
                  </label>
                  {editingMember.photoSrc ? (
                    <button
                      type="button"
                      onClick={() =>
                        setEditingMember({ ...editingMember, photoSrc: undefined })
                      }
                      className="cursor-pointer text-xs font-semibold text-[#9E1320] hover:underline"
                    >
                      Remove Photo
                    </button>
                  ) : null}
                </div>

                <button
                  type="button"
                  disabled={busy}
                  onClick={() => {
                    const target = editingMember;
                    setEditingMember(null);
                    void onSaveMember(target);
                  }}
                  className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-5 text-xs font-bold text-photon hover:bg-phase-b disabled:opacity-60"
                >
                  <Save className="size-3.5" aria-hidden="true" />
                  <span>Save Member</span>
                </button>
              </div>
            </div>
          ) : null}

          <div className="divide-y divide-navy/10 rounded-xl border border-navy/12">
            {filteredMembers.map((member) => {
              const img = resolveAssetUrl(member.photoSrc, activeApi);
              return (
                <div
                  key={member.id}
                  className="flex flex-col justify-between gap-3 p-3.5 sm:flex-row sm:items-center"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-navy/10 bg-studio-bright font-mono text-xs font-bold text-navy">
                      {img ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={img} alt={member.name} className="size-full object-cover" />
                      ) : (
                        member.initials
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate font-display text-sm font-bold text-navy">
                          {member.name}
                        </p>
                        <span className="rounded bg-navy px-1.5 py-0.5 font-mono text-[10px] font-bold text-photon">
                          {member.batch}
                        </span>
                        {member.tier === "core" ? (
                          <span className="rounded bg-phase-r/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#9E1320]">
                            CORE
                          </span>
                        ) : null}
                      </div>
                      <p className="truncate font-mono text-[11px] text-slate-ink">
                        {member.role} · {member.wing}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingMember(member)}
                      className="min-h-8 cursor-pointer rounded-lg border border-navy/15 px-3 text-xs font-semibold text-navy hover:bg-navy hover:text-photon"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void onDeleteMember(member)}
                      aria-label={`Delete ${member.name}`}
                      className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-navy/15 text-slate-ink hover:border-phase-r hover:text-phase-r"
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* BATCHES */}
      {subTab === "batches" ? (
        <section className="space-y-4 rounded-2xl border border-navy/12 bg-white p-5 shadow-xs sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-extrabold text-navy">
                Batch Cohorts ({sortedBatches.length})
              </h2>
              <p className="text-xs text-slate-ink">
                Renaming a batch automatically updates all assigned members.
              </p>
            </div>
            <button
              type="button"
              disabled={busy}
              onClick={() =>
                void persistSection(
                  draft,
                  "/api/content/batches",
                  { batches: draft.batches },
                  "All batches saved cleanly"
                )
              }
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-4 text-xs font-bold text-photon hover:bg-phase-b"
            >
              <Save className="size-3.5" aria-hidden="true" />
              <span>Save All Batches</span>
            </button>
          </div>

          <div className="space-y-3">
            {sortedBatches.map((batch: ClubBatch) => (
              <div
                key={batch.id}
                className="grid grid-cols-1 gap-2.5 rounded-xl border border-navy/12 bg-studio-bright p-3.5 sm:grid-cols-12 sm:items-center"
              >
                <input
                  type="text"
                  value={batch.name}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      batches: prev.batches.map((b) =>
                        b.id === batch.id ? { ...b, name: e.target.value } : b
                      ),
                    }))
                  }
                  className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-xs font-bold text-navy sm:col-span-3"
                />
                <input
                  type="text"
                  value={batch.subtitle}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      batches: prev.batches.map((b) =>
                        b.id === batch.id ? { ...b, subtitle: e.target.value } : b
                      ),
                    }))
                  }
                  className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-xs text-navy sm:col-span-4"
                />
                <input
                  type="text"
                  value={batch.status}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      batches: prev.batches.map((b) =>
                        b.id === batch.id ? { ...b, status: e.target.value } : b
                      ),
                    }))
                  }
                  className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-xs text-navy sm:col-span-3"
                />
                <div className="flex justify-end gap-1.5 sm:col-span-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void onSaveBatch(batch)}
                    className="min-h-9 cursor-pointer rounded-lg border border-navy/15 bg-white px-3 text-xs font-semibold text-navy hover:bg-navy hover:text-photon"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => void onDeleteBatch(batch)}
                    aria-label={`Remove ${batch.name}`}
                    className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border border-navy/15 bg-white text-slate-ink hover:text-phase-r"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-dashed border-navy/25 p-3.5 sm:grid-cols-12 sm:items-center">
            <input
              type="text"
              placeholder="New Batch (e.g. Batch 2K27)"
              value={newBatchForm.name}
              onChange={(e) => setNewBatchForm((p) => ({ ...p, name: e.target.value }))}
              className="min-h-9 rounded-lg border border-navy/15 bg-studio-bright px-3 text-xs text-navy sm:col-span-3"
            />
            <input
              type="text"
              placeholder="Cohort Subtitle"
              value={newBatchForm.subtitle}
              onChange={(e) => setNewBatchForm((p) => ({ ...p, subtitle: e.target.value }))}
              className="min-h-9 rounded-lg border border-navy/15 bg-studio-bright px-3 text-xs text-navy sm:col-span-4"
            />
            <input
              type="text"
              placeholder="Status"
              value={newBatchForm.status}
              onChange={(e) => setNewBatchForm((p) => ({ ...p, status: e.target.value }))}
              className="min-h-9 rounded-lg border border-navy/15 bg-studio-bright px-3 text-xs text-navy sm:col-span-3"
            />
            <button
              type="button"
              disabled={busy || !newBatchForm.name.trim()}
              onClick={() => {
                const name = newBatchForm.name.trim();
                const batch: ClubBatch = {
                  id: `batch-${Date.now().toString(36)}`,
                  name,
                  subtitle: newBatchForm.subtitle.trim() || "Club Cohort",
                  status: newBatchForm.status.trim() || "Active",
                  order: draft.batches.length + 1,
                };
                setNewBatchForm({ name: "", subtitle: "", status: "Active" });
                void onSaveBatch(batch);
              }}
              className="inline-flex min-h-9 cursor-pointer items-center justify-center gap-1 rounded-lg bg-phase-y px-3 text-xs font-bold text-void disabled:opacity-50 sm:col-span-2"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              <span>Add Batch</span>
            </button>
          </div>
        </section>
      ) : null}

      {/* FACULTY MENTORS */}
      {subTab === "mentors" ? (
        <section className="space-y-4 rounded-2xl border border-navy/12 bg-white p-5 shadow-xs sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-extrabold text-navy">
              Faculty Mentors ({draft.mentors.length})
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setDraft((prev) => ({
                    ...prev,
                    mentors: [
                      ...prev.mentors,
                      {
                        id: `mentor-${Date.now().toString(36)}`,
                        name: "New Faculty Mentor",
                        role: "Faculty Mentor",
                        detail: "Department · BIT Mesra Patna",
                      },
                    ],
                  }))
                }
                className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-xl border border-navy/15 bg-studio-bright px-3 text-xs font-semibold text-navy"
              >
                <Plus className="size-3.5" aria-hidden="true" />
                <span>Add Mentor</span>
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() =>
                  void persistSection(
                    draft,
                    "/api/content/mentors",
                    { mentors: draft.mentors },
                    "Mentors saved"
                  )
                }
                className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-4 text-xs font-bold text-photon hover:bg-phase-b"
              >
                <Save className="size-3.5" aria-hidden="true" />
                <span>Save Mentors</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {draft.mentors.map((mentor, idx) => (
              <div
                key={mentor.id}
                className="grid grid-cols-1 gap-2.5 rounded-xl border border-navy/12 bg-studio-bright p-3.5 sm:grid-cols-12 sm:items-center"
              >
                <input
                  type="text"
                  value={mentor.name}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      mentors: prev.mentors.map((m, i) =>
                        i === idx ? { ...m, name: e.target.value } : m
                      ),
                    }))
                  }
                  className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-sm font-bold text-navy sm:col-span-4"
                />
                <input
                  type="text"
                  value={mentor.role}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      mentors: prev.mentors.map((m, i) =>
                        i === idx ? { ...m, role: e.target.value } : m
                      ),
                    }))
                  }
                  className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-xs text-navy sm:col-span-3"
                />
                <input
                  type="text"
                  value={mentor.detail}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      mentors: prev.mentors.map((m, i) =>
                        i === idx ? { ...m, detail: e.target.value } : m
                      ),
                    }))
                  }
                  className="min-h-9 rounded-lg border border-navy/15 bg-white px-3 text-xs text-slate-ink sm:col-span-4"
                />
                <button
                  type="button"
                  onClick={() =>
                    setDraft((prev) => ({
                      ...prev,
                      mentors: prev.mentors.filter((_, i) => i !== idx),
                    }))
                  }
                  aria-label="Remove mentor"
                  className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border border-navy/15 bg-white text-slate-ink hover:text-phase-r sm:col-span-1"
                >
                  <Trash2 className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
