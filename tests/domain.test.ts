import test from "node:test";
import assert from "node:assert/strict";
import { CLUB_CONFIG } from "../src/config/club.ts";
import { ACHIEVEMENTS_LIST } from "../src/content/achievements.ts";
import { MAGAZINE_EDITION, MAGAZINE_HIGHLIGHTS } from "../src/content/magazine.ts";
import {
  ALL_MEMBERS_PROFILES,
  CLUB_BATCHES_LIST,
  CLUB_MEMBERS_PROFILES,
  CLUB_MENTORS,
  CLUB_WINGS_LIST,
  CORE_TEAM_PROFILES,
} from "../src/content/team.ts";
import {
  clamp01,
  dampFactor,
  elementScrollProgress,
  remapRange,
  smoothstep,
} from "../src/engine/scrollMath.ts";
import { DEFAULT_CLUB_DATA } from "../src/content/defaultData.ts";
import { normalizeClubBundle } from "../src/lib/clubDataNormalize.ts";
import { withBasePath } from "../src/lib/assets.ts";

test("Club config exposes verified @oorjaclub.bitp metadata", () => {
  assert.ok(CLUB_CONFIG.clubName.length > 0);
  assert.ok(CLUB_CONFIG.email.includes("@"));
  assert.ok(CLUB_CONFIG.instagramUrl.includes("oorjaclub.bitp"));
  assert.ok(CLUB_CONFIG.bio.length > 20);
  assert.ok(CLUB_CONFIG.sections?.announcements.visible === true);
  assert.ok(DEFAULT_CLUB_DATA.announcements.length >= 1);
});

test("normalizeClubBundle safely upgrades partial legacy bundles", () => {
  const legacy = {
    siteConfig: { ...CLUB_CONFIG, sections: undefined },
    batches: CLUB_BATCHES_LIST,
    achievements: ACHIEVEMENTS_LIST,
    magazine: { edition: MAGAZINE_EDITION, highlights: MAGAZINE_HIGHLIGHTS },
    mentors: CLUB_MENTORS,
    members: ALL_MEMBERS_PROFILES,
  };
  const upgraded = normalizeClubBundle(legacy, DEFAULT_CLUB_DATA);
  assert.equal(upgraded.siteConfig.sections?.magazine.visible, true);
  assert.ok(upgraded.announcements.length >= 1);
});

test("Showcase section data slices maintain valid batch and wing structure", () => {
  assert.ok(ACHIEVEMENTS_LIST.length >= 4);
  assert.equal(ACHIEVEMENTS_LIST[0]?.featured, true);
  assert.equal(MAGAZINE_EDITION.title, "SPARK, Volume 1");
  assert.ok(MAGAZINE_EDITION.coverImage.startsWith("/brand/"));
  assert.ok(MAGAZINE_HIGHLIGHTS.length >= 3);

  assert.equal(CLUB_BATCHES_LIST.length, 4);
  assert.equal(CLUB_WINGS_LIST.length, 6);
  assert.equal(CLUB_MENTORS.length, 3);
  assert.ok(CORE_TEAM_PROFILES.some((m) => m.name === "Nipun Sinha"));
  assert.ok(CORE_TEAM_PROFILES.some((m) => m.name === "Pranjal Bhattacharya"));
  assert.ok(ALL_MEMBERS_PROFILES.length > CLUB_MEMBERS_PROFILES.length);

  const coveredWings = new Set(CLUB_MEMBERS_PROFILES.map((m) => m.wing));
  for (const wing of CLUB_WINGS_LIST) {
    assert.ok(coveredWings.has(wing), `Expected member slot coverage for wing: ${wing}`);
  }

  const coveredBatches = new Set(ALL_MEMBERS_PROFILES.map((m) => m.batch));
  for (const batch of CLUB_BATCHES_LIST) {
    assert.ok(coveredBatches.has(batch.name), `Expected member coverage for batch: ${batch.name}`);
  }
});

test("Scroll choreography math clamps, eases, and damps deterministically", () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(1.5), 1);
  assert.equal(remapRange(0.5, 0, 1, 10, 20), 15);
  assert.equal(remapRange(0.5, 0, 1, 10, 20, true), 15);
  assert.equal(smoothstep(0), 0);
  assert.equal(smoothstep(1), 1);
  assert.ok(dampFactor(10, 0.016) > 0 && dampFactor(10, 0.016) < 1);
  assert.equal(elementScrollProgress(900, 300, 900), 0);
  assert.equal(elementScrollProgress(-300, 300, 900), 1);
});

test("Asset path helper preserves leading slash cleanly", () => {
  assert.equal(withBasePath("/brand/oorja-emblem.webp"), "/brand/oorja-emblem.webp");
  assert.equal(withBasePath("brand/oorja-emblem.webp"), "/brand/oorja-emblem.webp");
});
