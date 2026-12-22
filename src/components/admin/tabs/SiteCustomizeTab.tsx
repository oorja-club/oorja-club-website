"use client";

import { Eye, EyeOff, Save, Sliders } from "lucide-react";
import { DEFAULT_SECTION_SETTINGS } from "@/lib/clubDataNormalize";
import type { SiteSectionsConfig } from "@/types/domain";
import type { SharedAdminProps } from "@/components/admin/adminShared";
import { cn } from "@/lib/cn";

const SECTION_META_LABELS: Array<{
  key: keyof SiteSectionsConfig;
  label: string;
  hint: string;
}> = [
  {
    key: "announcements",
    label: "Live Announcements",
    hint: "Pinned top alert + campus notice board right below the hero.",
  },
  {
    key: "achievements",
    label: "Achievements & Milestones",
    hint: "Inauguration spotlight and milestone cards.",
  },
  {
    key: "magazine",
    label: "Club Magazine (SPARK)",
    hint: "Cover showcase, downloadable PDF reader, and feature highlights.",
  },
  {
    key: "coreTeam",
    label: "Faculty Mentors & Core Team",
    hint: "Mentorship advisory and executive core student leads.",
  },
  {
    key: "members",
    label: "Batch-Wise Directory",
    hint: "Searchable directory organized by cohort and wing.",
  },
  {
    key: "connect",
    label: "Social & Campus Connect",
    hint: "Instagram, email desk, campus portal, and live inquiry form.",
  },
];

export function SiteCustomizeTab({
  draft,
  setDraft,
  busy,
  persistSection,
}: SharedAdminProps) {
  const site = draft.siteConfig;
  const sections = site.sections || DEFAULT_SECTION_SETTINGS;

  const updateSite = (patch: Partial<typeof site>) => {
    setDraft((prev) => ({
      ...prev,
      siteConfig: { ...prev.siteConfig, ...patch },
    }));
  };

  const updateSectionMeta = (
    key: keyof SiteSectionsConfig,
    patch: Partial<{ visible: boolean; heading: string; subtitle: string }>
  ) => {
    const prevSec = sections[key] || DEFAULT_SECTION_SETTINGS[key];
    updateSite({
      sections: {
        ...sections,
        [key]: { ...prevSec, ...patch },
      },
    });
  };

  const handleSave = () =>
    void persistSection(
      draft,
      "/api/content/site",
      draft.siteConfig,
      "Website branding & section settings updated"
    );

  return (
    <div className="space-y-6">
      {/* Brand, Hero & Socials */}
      <section className="space-y-5 rounded-2xl border border-navy/12 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sliders className="size-5 text-phase-b" aria-hidden="true" />
              <h2 className="font-display text-xl font-extrabold text-navy">
                Customize Club Identity, Hero &amp; Socials
              </h2>
            </div>
            <p className="text-xs text-slate-ink">
              Update every piece of branding, hero buttons, social links, and contact details.
            </p>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={handleSave}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-4 text-xs font-bold text-photon hover:bg-phase-b disabled:opacity-60"
          >
            <Save className="size-4" aria-hidden="true" />
            <span>{busy ? "Saving…" : "Save Changes"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {(
            [
              ["clubName", "Short Club Name (Wordmark)"],
              ["formalName", "Full Club Title"],
              ["motto", "Club Motto"],
              ["tagline", "Site Tagline"],
              ["institute", "Institute Name"],
              ["email", "Official Contact Email"],
              ["instagramHandle", "Instagram Handle"],
              ["instagramUrl", "Instagram Link"],
              ["bitPatnaUrl", "Campus Portal Link"],
              ["address", "Campus Address"],
              ["heroPrimaryCtaLabel", "Hero Primary Button Label"],
              ["heroSecondaryCtaLabel", "Hero Secondary Button Label"],
              ["heroExploreLabel", "Hero Scroll Button Label"],
              ["connectPrimaryHeading", "Contact Form Heading"],
              ["footerBlurb", "Footer Campus Line"],
            ] as const
          ).map(([field, label]) => (
            <div key={field} className="space-y-1">
              <label className="block text-[11px] font-semibold text-slate-ink">
                {label}
              </label>
              <input
                type="text"
                value={String(site[field] || "")}
                onChange={(e) => updateSite({ [field]: e.target.value })}
                className="min-h-10 w-full rounded-xl border border-navy/15 bg-studio-bright px-3 text-sm text-navy focus:border-navy focus:bg-white focus:outline-none"
              />
            </div>
          ))}

          <div className="flex items-center justify-between rounded-xl border border-navy/12 bg-studio-bright px-4 py-3">
            <div>
              <p className="text-xs font-bold text-navy">Public Inquiry Form</p>
              <p className="text-[11px] text-slate-ink">
                Allow visitors to submit questions directly to Admin Inbox.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                updateSite({ connectFormEnabled: site.connectFormEnabled === false })
              }
              className={cn(
                "min-h-8 cursor-pointer rounded-lg px-3 text-xs font-bold transition-colors",
                site.connectFormEnabled !== false
                  ? "bg-emerald-600 text-photon"
                  : "border border-navy/20 bg-white text-slate-ink"
              )}
            >
              {site.connectFormEnabled !== false ? "Enabled" : "Hidden"}
            </button>
          </div>

          <div className="space-y-1 sm:col-span-2">
            <label className="block text-[11px] font-semibold text-slate-ink">
              Hero Introduction Bio
            </label>
            <textarea
              rows={2}
              value={site.bio}
              onChange={(e) => updateSite({ bio: e.target.value })}
              className="w-full rounded-xl border border-navy/15 bg-studio-bright px-3 py-2 text-sm text-navy focus:border-navy focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Full Website Sections Manager */}
      <section className="space-y-4 rounded-2xl border border-navy/12 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 pb-4">
          <div>
            <h3 className="font-display text-lg font-extrabold text-navy">
              Homepage Sections Control (Show / Hide &amp; Custom Headings)
            </h3>
            <p className="text-xs text-slate-ink">
              Control which sections visitors see on the website and customize every section&apos;s
              headline and subtitle.
            </p>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={handleSave}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-4 text-xs font-bold text-photon hover:bg-phase-b disabled:opacity-60"
          >
            <Save className="size-3.5" aria-hidden="true" />
            <span>Save Sections</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {SECTION_META_LABELS.map(({ key, label, hint }) => {
            const cfg = sections[key] || DEFAULT_SECTION_SETTINGS[key];
            const isVisible = cfg.visible !== false;
            return (
              <div
                key={key}
                className={cn(
                  "rounded-xl border p-4 space-y-3 transition-colors",
                  isVisible
                    ? "border-navy/12 bg-studio-bright"
                    : "border-dashed border-navy/20 bg-slate-50 opacity-75"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-display text-sm font-extrabold text-navy">
                      {label}
                    </h4>
                    <p className="text-[11px] text-slate-ink">{hint}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => updateSectionMeta(key, { visible: !isVisible })}
                    className={cn(
                      "inline-flex min-h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-xs font-bold transition-colors",
                      isVisible
                        ? "border-emerald-600/30 bg-emerald-50 text-emerald-800"
                        : "border-navy/20 bg-white text-slate-ink"
                    )}
                  >
                    {isVisible ? (
                      <Eye className="size-3.5" aria-hidden="true" />
                    ) : (
                      <EyeOff className="size-3.5" aria-hidden="true" />
                    )}
                    <span>{isVisible ? "Visible" : "Hidden"}</span>
                  </button>
                </div>

                <div className="space-y-2">
                  <input
                    type="text"
                    value={cfg.heading}
                    onChange={(e) =>
                      updateSectionMeta(key, { heading: e.target.value })
                    }
                    placeholder="Section heading"
                    aria-label={`${label} heading`}
                    className="min-h-9 w-full rounded-lg border border-navy/15 bg-white px-3 text-xs font-bold text-navy"
                  />
                  <textarea
                    rows={2}
                    value={cfg.subtitle}
                    onChange={(e) =>
                      updateSectionMeta(key, { subtitle: e.target.value })
                    }
                    placeholder="Section description"
                    aria-label={`${label} subtitle`}
                    className="w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-xs text-slate-ink"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
