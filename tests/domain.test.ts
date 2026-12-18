import test from "node:test";
import assert from "node:assert/strict";
import { CLUB_CONFIG } from "../src/config/club.ts";
import { WINGS_CONTENT, SPARK_WING } from "../src/content/wings.ts";
import { CLUB_PROJECTS } from "../src/content/projects.ts";
import { CLUB_EVENTS, TEAM_SLOTS } from "../src/content/team.ts";
import { clamp01, dampFactor, elementScrollProgress, remapRange, smoothstep } from "../src/engine/scrollMath.ts";
import { computeElectricalWaveforms } from "../src/lib/electrical-sim.ts";
import { buildApplicationDossier, validateJoinApplication } from "../src/lib/validation.ts";
import { withBasePath } from "../src/lib/assets.ts";

test("Club content registries satisfy uniqueness and non-empty invariants", () => {
  assert.ok(CLUB_CONFIG.clubName.length > 0);
  assert.ok(CLUB_CONFIG.email.includes("@"));
  assert.ok(WINGS_CONTENT.length >= 3);
  assert.ok(SPARK_WING.pillars.length === 4);

  const projectIds = new Set(CLUB_PROJECTS.map((p) => p.id));
  assert.equal(projectIds.size, CLUB_PROJECTS.length);
  assert.ok(CLUB_EVENTS.length >= 3);
  assert.ok(TEAM_SLOTS.length >= 4);
});

test("Scroll choreography math clamps and remaps progress deterministically", () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(1.5), 1);
  assert.equal(remapRange(0.5, 0, 1, 10, 20), 15);
  assert.equal(remapRange(0.5, 0, 1, 10, 20, true), 15);
  assert.equal(smoothstep(0), 0);
  assert.equal(smoothstep(1), 1);
  assert.ok(dampFactor(10, 0.016) > 0 && dampFactor(10, 0.016) < 1);
  assert.equal(remapRange(0, 0.2, 0.8, 10, 20), 10);
  assert.equal(remapRange(1, 0.2, 0.8, 10, 20), 20);
  assert.equal(elementScrollProgress(900, 300, 900), 0);
  assert.equal(elementScrollProgress(-300, 300, 900), 1);
});

test("Electrical waveform simulator produces bounded samples and deterministic harmonic bins", () => {
  const { points, metrics } = computeElectricalWaveforms("three-phase", 50, 75, 4, 0, 120);
  assert.equal(points.length, 120);
  for (const pt of points) {
    assert.ok(pt.phaseA >= -1.15 && pt.phaseA <= 1.15);
    assert.ok(pt.phaseB >= -1.15 && pt.phaseB <= 1.15);
    assert.ok(pt.phaseC >= -1.15 && pt.phaseC <= 1.15);
  }
  assert.ok(metrics.rmsVoltage > 200 && metrics.rmsVoltage < 260);
  assert.ok(metrics.activePowerKw > 0);
  assert.equal(metrics.harmonicSpectrum.length, 4);
  assert.equal(metrics.harmonicSpectrum[0].magnitudePct, 100);
});

test("Join validation enforces BIT Mesra roll pattern and builds clean dossier", () => {
  const badErrors = validateJoinApplication({
    fullName: "A",
    rollNumber: "12345",
    email: "invalid",
    batchYear: "",
    primaryWing: "",
    roleInterest: "",
    projectIdea: "short",
    experienceLevel: "Starter Track",
  });
  assert.ok(badErrors.fullName);
  assert.ok(badErrors.rollNumber);
  assert.ok(badErrors.email);
  assert.ok(badErrors.batchYear);
  assert.ok(badErrors.primaryWing);
  assert.ok(badErrors.projectIdea);

  const validInput = {
    fullName: "Mohan Sharma",
    rollNumber: "btech/15200/26",
    email: "mohan@bitmesra.ac.in",
    batchYear: "1st Year (B.Tech)",
    primaryWing: WINGS_CONTENT[0].title,
    roleInterest: "Hardware Builder",
    projectIdea: "Build a closed-loop buck converter on STM32 with DSO telemetry.",
    experienceLevel: "Starter Track" as const,
  };
  assert.deepEqual(validateJoinApplication(validInput), {});
  const dossier = buildApplicationDossier(validInput);
  assert.ok(dossier.subject.includes("BTECH/15200/26"));
  assert.ok(dossier.mailtoHref.startsWith("mailto:oorjaclubbitp@gmail.com"));
});

test("Asset path helper preserves leading slash cleanly", () => {
  assert.equal(withBasePath("/brand/oorja-emblem.webp"), "/brand/oorja-emblem.webp");
  assert.equal(withBasePath("brand/oorja-emblem.webp"), "/brand/oorja-emblem.webp");
});
