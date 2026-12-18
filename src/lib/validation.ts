import type { RsvpInput } from "@/types/domain";

export interface ValidationErrors {
  fullName?: string;
  rollNumber?: string;
  email?: string;
  batchYear?: string;
  eventChoice?: string;
}

const BIT_ROLL_PATTERN = /^(BTECH|IMSC|MTECH|BE)\/\d{4,6}\/\d{2}$/i;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRsvp(input: RsvpInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = "Enter your full name.";
  }

  const normalizedRoll = input.rollNumber.trim().toUpperCase();
  if (!normalizedRoll) {
    errors.rollNumber = "Enter your BIT Mesra roll number (e.g., BTECH/15200/26).";
  } else if (!BIT_ROLL_PATTERN.test(normalizedRoll)) {
    errors.rollNumber = "Use BIT roll format like BTECH/15200/26.";
  }

  const normalizedEmail = input.email.trim();
  if (!normalizedEmail) {
    errors.email = "Enter an email address for event updates.";
  } else if (!EMAIL_PATTERN.test(normalizedEmail)) {
    errors.email = "Enter a valid email address.";
  }

  if (!input.batchYear.trim()) {
    errors.batchYear = "Select your batch year.";
  }

  if (!input.eventChoice.trim()) {
    errors.eventChoice = "Pick an event or showcase track.";
  }

  return errors;
}

export function buildRsvpPass(input: RsvpInput): {
  passCode: string;
  subject: string;
  bodyText: string;
  mailtoHref: string;
} {
  const cleanRoll = input.rollNumber.trim().toUpperCase();
  const digits = cleanRoll.replace(/\D/g, "").slice(-4) || "0001";
  const passCode = `ORJ-${digits}`;
  const subject = `[Oorja RSVP · ${passCode}] ${input.fullName.trim()} — ${input.eventChoice}`;

  const bodyLines = [
    "OORJA BIT MESRA PATNA — EVENT PASS & CLUB RSVP",
    "----------------------------------------------",
    `Pass ID      : ${passCode}`,
    `Name         : ${input.fullName.trim()}`,
    `Roll Number  : ${cleanRoll}`,
    `Batch        : ${input.batchYear}`,
    `Email        : ${input.email.trim()}`,
    `Spotlight    : ${input.eventChoice}`,
    input.note.trim() ? `Note         : ${input.note.trim()}` : "",
  ].filter(Boolean);

  const bodyText = bodyLines.join("\n");
  const mailtoHref = `mailto:oorjaclubbitp@gmail.com?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyText)}`;

  return { passCode, subject, bodyText, mailtoHref };
}
