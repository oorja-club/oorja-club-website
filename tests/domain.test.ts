import test from "node:test";
import assert from "node:assert/strict";
import { CLUB_CONFIG } from "../src/config/club.ts";
import {
  clamp01,
  dampFactor,
  elementScrollProgress,
  remapRange,
  smoothstep,
} from "../src/engine/scrollMath.ts";
import { withBasePath } from "../src/lib/assets.ts";

test("Club config exposes verified @oorjaclub.bitp metadata", () => {
  assert.ok(CLUB_CONFIG.clubName.length > 0);
  assert.ok(CLUB_CONFIG.email.includes("@"));
  assert.ok(CLUB_CONFIG.instagramUrl.includes("oorjaclub.bitp"));
  assert.ok(CLUB_CONFIG.bio.length > 20);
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
