"use client";

import {
  Award,
  Bell,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Inbox,
  LayoutGrid,
  Plus,
  Sliders,
  Upload,
  Users,
} from "lucide-react";
import type { ClubInquiry } from "@/types/domain";
import type { AdminTabId, SharedAdminProps } from "@/components/admin/adminShared";
import { cn } from "@/lib/cn";

interface OverviewTabProps extends SharedAdminProps {
  inquiries: ClubInquiry[];
  unreadInquiriesCount: number;
}

export function OverviewTab({
  draft,
  inquiries,
  unreadInquiriesCount,
  backendOnline,
  setActiveTab,
}: OverviewTabProps) {
  const activeAnnouncements = (draft.announcements || []).filter((a) => a.active !== false);
  const pinnedNotice = activeAnnouncements.find((a) => a.pinned);
  const hasPdf = Boolean(draft.magazine.edition.pdfUrl);

  const stats = [
    {
      label: "Active Announcements",
      value: activeAnnouncements.length,
      sub: pinnedNotice ? "1 pinned to hero" : "Ready to publish",
      icon: Bell,
      tone: "text-phase-r bg-red-50 border-phase-r/20",
      tab: "announcements" as AdminTabId,
    },
    {
      label: "Club Members",
      value: draft.members.length,
      sub: `${draft.batches.length} batches · ${draft.mentors.length} mentors`,
      icon: Users,
      tone: "text-phase-b bg-blue-50 border-phase-b/20",
      tab: "people" as AdminTabId,
    },
    {
      label: "SPARK Magazine",
      value: hasPdf ? "PDF Live" : "No PDF",
      sub: draft.magazine.edition.title,
      icon: BookOpen,
      tone: hasPdf
        ? "text-emerald-700 bg-emerald-50 border-emerald-600/20"
        : "text-amber-700 bg-amber-50 border-amber-500/25",
      tab: "magazine" as AdminTabId,
    },
    {
      label: "Inbox Inquiries",
      value: inquiries.length,
      sub: unreadInquiriesCount > 0 ? `${unreadInquiriesCount} waiting review` : "All caught up",
      icon: Inbox,
      tone:
        unreadInquiriesCount > 0
          ? "text-[#9E1320] bg-red-50 border-phase-r/25"
          : "text-navy bg-studio-bright border-navy/15",
      tab: "inquiries" as AdminTabId,
    },
  ];

  const quickActions = [
    {
      title: "Post an Announcement",
      desc: "Add event alerts, induction dates, or pin a live banner on top of the homepage.",
      cta: "Open Announcements",
      icon: Plus,
      tab: "announcements" as AdminTabId,
    },
    {
      title: "Upload Magazine PDF",
      desc: "Upload SPARK PDF so visitors can read inline or download straight from #magazine.",
      cta: "Open Magazine Studio",
      icon: Upload,
      tab: "magazine" as AdminTabId,
    },
    {
      title: "Manage Batches & Members",
      desc: "Add new batch cohorts, upload member photos, or promote coordinators to Core Team.",
      cta: "Open Directory",
      icon: Users,
      tab: "people" as AdminTabId,
    },
    {
      title: "Customize Whole Site",
      desc: "Edit section titles, toggle sections ON/OFF, or change hero buttons & social links.",
      cta: "Customize Site",
      icon: Sliders,
      tab: "site" as AdminTabId,
    },
  ];

  const visibleSectionsCount = Object.values(draft.siteConfig.sections || {}).filter(
    (s) => s.visible !== false
  ).length;

  return (
    <div className="space-y-6">
      {/* Friendly Welcome Strip */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-navy/12 bg-gradient-to-r from-navy via-[#061E4F] to-[#0A2966] p-5 text-photon sm:flex-row sm:items-center sm:p-6">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] font-bold tracking-wider text-phase-y">
            {backendOnline ? "LIVE SERVER CONNECTED" : "PREVIEW WORKSPACE"}
          </p>
          <h2 className="font-display text-xl font-extrabold text-photon sm:text-2xl">
            Welcome to Oorja Website Control Center
          </h2>
          <p className="max-w-2xl text-xs leading-relaxed text-mist sm:text-sm">
            Every change you save here updates the live Oorja Club website directly —
            announcements, magazine PDF, achievements, core leads, batch members, and site layout.
          </p>
        </div>

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-phase-y px-4 text-xs font-bold text-void transition-colors hover:bg-photon"
        >
          <span>Open Live Website</span>
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* KPI Overview Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <button
              key={stat.label}
              type="button"
              onClick={() => setActiveTab(stat.tab)}
              className="group flex cursor-pointer items-start justify-between gap-3 rounded-2xl border border-navy/12 bg-white p-5 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-navy/25"
            >
              <div className="min-w-0 space-y-1">
                <p className="text-xs font-semibold text-slate-ink">{stat.label}</p>
                <p className="font-display text-2xl font-extrabold text-navy tabular-nums">
                  {stat.value}
                </p>
                <p className="truncate font-mono text-[11px] text-slate-ink/85">
                  {stat.sub}
                </p>
              </div>
              <span
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-xl border",
                  stat.tone
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Guided Quick Actions for Beginners */}
      <section className="rounded-2xl border border-navy/12 bg-white p-5 shadow-xs space-y-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-extrabold text-navy">
              Quick Actions
            </h3>
            <p className="text-xs text-slate-ink">
              Pick any task below to jump straight to that editor.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-studio-bright px-3 py-1 font-mono text-[11px] font-semibold text-navy">
            <LayoutGrid className="size-3.5 text-phase-b" aria-hidden="true" />
            <span>{visibleSectionsCount || 6} Sections Active</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {quickActions.map((qa) => {
            const Icon = qa.icon;
            return (
              <div
                key={qa.title}
                className="flex flex-col justify-between gap-4 rounded-xl border border-navy/10 bg-studio-bright p-4"
              >
                <div className="flex items-start gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-navy text-phase-y">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <h4 className="font-display text-sm font-bold text-navy">
                      {qa.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-slate-ink">{qa.desc}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab(qa.tab)}
                  className="inline-flex min-h-9 w-fit cursor-pointer items-center rounded-lg border border-navy/15 bg-white px-3.5 text-xs font-bold text-navy transition-colors hover:bg-navy hover:text-photon"
                >
                  {qa.cta}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom 2-column summary: Recent Notices & Achievements */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-navy/12 bg-white p-5 shadow-xs space-y-3 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-extrabold text-navy">
              Live Announcements ({activeAnnouncements.length})
            </h3>
            <button
              type="button"
              onClick={() => setActiveTab("announcements")}
              className="cursor-pointer font-mono text-xs font-bold text-phase-b hover:underline"
            >
              Manage →
            </button>
          </div>
          {activeAnnouncements.length > 0 ? (
            <div className="space-y-2.5">
              {activeAnnouncements.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-navy/10 bg-studio-bright p-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] font-bold">
                      {item.pinned ? (
                        <span className="rounded bg-phase-r px-1.5 py-0.5 text-photon">
                          PINNED
                        </span>
                      ) : null}
                      <span className="text-phase-b">{item.category.toUpperCase()}</span>
                      <span className="text-slate-ink/70">· {item.dateLabel}</span>
                    </div>
                    <p className="mt-1 truncate text-sm font-bold text-navy">
                      {item.title}
                    </p>
                  </div>
                  <CheckCircle2
                    className="size-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-navy/20 p-4 text-xs text-slate-ink">
              No active announcements right now. Create one in the Announcements tab.
            </p>
          )}
        </section>

        <section className="rounded-2xl border border-navy/12 bg-white p-5 shadow-xs space-y-3 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-extrabold text-navy">
              Highlights &amp; Recent Inbox
            </h3>
            <button
              type="button"
              onClick={() => setActiveTab(inquiries.length > 0 ? "inquiries" : "achievements")}
              className="cursor-pointer font-mono text-xs font-bold text-phase-b hover:underline"
            >
              {inquiries.length > 0 ? "View Inbox →" : "Achievements →"}
            </button>
          </div>
          {inquiries.length > 0 ? (
            <div className="space-y-2.5">
              {inquiries.slice(0, 3).map((inq) => (
                <div
                  key={inq.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-navy/10 bg-studio-bright p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-navy">
                      {inq.name}{" "}
                      <span className="font-normal text-xs text-slate-ink">
                        ({inq.topic})
                      </span>
                    </p>
                    <p className="truncate text-xs text-slate-ink">{inq.message}</p>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 rounded px-2 py-0.5 font-mono text-[10px] font-bold",
                      inq.status === "new"
                        ? "bg-phase-r text-photon"
                        : "bg-emerald-100 text-emerald-800"
                    )}
                  >
                    {inq.status.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-3 rounded-xl border border-navy/10 bg-studio-bright p-4">
              <Award className="size-5 shrink-0 text-phase-b" aria-hidden="true" />
              <div className="text-xs text-slate-ink">
                <p className="font-bold text-navy">
                  {draft.achievements.length} Achievements Published
                </p>
                <p>No pending student inquiries in your inbox right now.</p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
