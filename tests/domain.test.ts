import test from "node:test";
import assert from "node:assert/strict";
import { CLUB_CONFIG } from "../src/config/club.ts";
import {
  CLUB_MENTORS,
  CLUB_WINGS,
  SHOWCASE_PILLARS,
  SPARK_HIGHLIGHT,
} from "../src/content/highlights.ts";
import { CLUB_EVENTS } from "../src/content/events.ts";
import {
  clamp01,
  dampFactor,
  elementScrollProgress,
  remapRange,
  smoothstep,
} from "../src/engine/scrollMath.ts";
import { buildRsvpPass, validateRsvp } from "../src/lib/validation.ts";
import { withBasePath } from "../src/lib/assets.ts";

test("Showcase event and highlight registries satisfy non-empty uniqueness invariants", () => {
  assert.ok(CLUB_CONFIG.clubName.length > 0);
  assert.ok(CLUB_CONFIG.email.includes("@"));
  assert.ok(CLUB_CONFIG.instagramUrl.includes("oorjaclub.bitp"));
  assert.equal(SHOWCASE_PILLARS.length, 3);
  assert.equal(SPARK_HIGHLIGHT.pillars.length, 4);
  assert.equal(CLUB_MENTORS.length, 3);
  assert.equal(CLUB_WINGS.length, 6);

  const eventIds = new Set(CLUB_EVENTS.map((ev) => ev.id));
  assert.equal(eventIds.size, CLUB_EVENTS.length);
  assert.ok(CLUB_EVENTS.length >= 3);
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

test("RSVP validation enforces BIT Mesra roll pattern and builds clean digital pass", () => {
  const badErrors = validateRsvp({
    fullName: "A",
    rollNumber: "12345",
    email: "invalid",
    batchYear: "",
    eventChoice: "",
    note: "",
  });
  assert.ok(badErrors.fullName);
  assert.ok(badErrors.rollNumber);
  assert.ok(badErrors.email);
  assert.ok(badErrors.batchYear);
  assert.ok(badErrors.eventChoice);

  const validInput = {
    fullName: "Mohan Sharma",
    rollNumber: "btech/15200/26",
    email: "mohan@bitmesra.ac.in",
    batchYear: "1st Year",
    eventChoice: CLUB_EVENTS[0].title,
    note: "Looking forward to the SPARK showcase.",
  };
  assert.deepEqual(validateRsvp(validInput), {});
  const pass = buildRsvpPass(validInput);
  assert.equal(pass.passCode, "ORJ-0026");
  assert.ok(pass.mailtoHref.startsWith("mailto:oorjaclubbitp@gmail.com"));
});

test("Asset path helper preserves leading slash cleanly", () => {
  assert.equal(withBasePath("/brand/oorja-emblem.webp"), "/brand/oorja-emblem.webp");
  assert.equal(withBasePath("brand/oorja-emblem.webp"), "/brand/oorja-emblem.webp");
});
