import test from "node:test";
import assert from "node:assert/strict";
import { EEE_CURRICULUM } from "../src/data/curriculum.ts";
import { computeElectricalWaveforms } from "../src/lib/electrical-sim.ts";
import { buildApplicationDossier, validateJoinApplication } from "../src/lib/validation.ts";
import { withBasePath } from "../src/lib/assets.ts";

test("NEP-2020 EEE curriculum sums to exactly 168 credits across 8 semesters", () => {
  assert.equal(EEE_CURRICULUM.length, 8);
  const grandTotal = EEE_CURRICULUM.reduce((sum, sem) => sum + sem.totalCredits, 0);
  assert.equal(grandTotal, 168);

  for (const sem of EEE_CURRICULUM) {
    const courseSum = sem.courses.reduce((acc, c) => acc + c.credits, 0);
    assert.equal(
      courseSum,
      sem.totalCredits,
      `Semester ${sem.semesterNumber} courses should sum to ${sem.totalCredits}`
    );
  }
});

test("Electrical waveform simulator produces bounded samples and deterministic metrics", () => {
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
    semester: "",
    primaryWing: "",
    roleInterest: "",
    projectIdea: "short",
    experienceLevel: "Beginner / Sem 1-2",
  });
  assert.ok(badErrors.fullName);
  assert.ok(badErrors.rollNumber);
  assert.ok(badErrors.email);
  assert.ok(badErrors.semester);
  assert.ok(badErrors.primaryWing);
  assert.ok(badErrors.projectIdea);

  const validInput = {
    fullName: "Mohan Sharma",
    rollNumber: "btech/15200/26",
    email: "mohan@bitmesra.ac.in",
    semester: "Semester II (SP-2027)",
    primaryWing: "EV Powertrains, Inverters & WPT",
    roleInterest: "Hardware Builder",
    projectIdea: "Build a closed-loop buck converter on STM32 with DSO telemetry.",
    experienceLevel: "Beginner / Sem 1-2" as const,
  };
  const noErrors = validateJoinApplication(validInput);
  assert.deepEqual(noErrors, {});

  const dossier = buildApplicationDossier(validInput);
  assert.ok(dossier.subject.includes("BTECH/15200/26"));
  assert.ok(dossier.mailtoHref.startsWith("mailto:oorjaclubbitp@gmail.com"));
});

test("Asset path helper preserves leading slash cleanly", () => {
  assert.equal(withBasePath("/brand/oorja-emblem.webp"), "/brand/oorja-emblem.webp");
  assert.equal(withBasePath("brand/oorja-emblem.webp"), "/brand/oorja-emblem.webp");
});
