import type { JoinApplicationInput } from "@/types/domain";

export interface ValidationErrors {
  fullName?: string;
  rollNumber?: string;
  email?: string;
  semester?: string;
  primaryWing?: string;
  projectIdea?: string;
}

const BIT_ROLL_PATTERN = /^(BTECH|IMSC|MTECH|BE)\/\d{4,6}\/\d{2}$/i;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateJoinApplication(input: JoinApplicationInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = "Enter your full name (at least 2 characters).";
  }

  const normalizedRoll = input.rollNumber.trim().toUpperCase();
  if (!normalizedRoll) {
    errors.rollNumber = "Enter your BIT Mesra roll number (e.g., BTECH/15200/26).";
  } else if (!BIT_ROLL_PATTERN.test(normalizedRoll)) {
    errors.rollNumber = "Use BIT format like BTECH/15200/26.";
  }

  const normalizedEmail = input.email.trim();
  if (!normalizedEmail) {
    errors.email = "Enter an active email address so club leads can reply.";
  } else if (!EMAIL_PATTERN.test(normalizedEmail)) {
    errors.email = "Enter a valid email address (e.g., name@bitmesra.ac.in).";
  }

  if (!input.semester.trim()) {
    errors.semester = "Select your current semester.";
  }

  if (!input.primaryWing.trim()) {
    errors.primaryWing = "Choose a technical wing or SPARK track.";
  }

  if (!input.projectIdea.trim() || input.projectIdea.trim().length < 15) {
    errors.projectIdea = "Share at least 15 characters on what you want to build or learn.";
  }

  return errors;
}

export function buildApplicationDossier(input: JoinApplicationInput): {
  subject: string;
  bodyText: string;
  mailtoHref: string;
} {
  const cleanRoll = input.rollNumber.trim().toUpperCase();
  const subject = `[Oorja BIT Patna] Induction Application — ${input.fullName.trim()} (${cleanRoll})`;
  const bodyLines = [
    "OORJA ELECTRICAL ENGINEERING SOCIETY · BIT MESRA PATNA",
    "-------------------------------------------------------",
    `Applicant Name   : ${input.fullName.trim()}`,
    `BIT Roll Number  : ${cleanRoll}`,
    `Email            : ${input.email.trim()}`,
    `Semester         : ${input.semester}`,
    `Experience Tier  : ${input.experienceLevel}`,
    `Preferred Wing   : ${input.primaryWing}`,
    `Interest / Role  : ${input.roleInterest || "General Member / Builder"}`,
    "",
    "Hardware / Project Pitch:",
    input.projectIdea.trim(),
    "",
    "Submitted via Oorja Club Web Portal (https://github.com/oorja-club)",
  ];
  const bodyText = bodyLines.join("\n");
  const mailtoHref = `mailto:oorjaclubbitp@gmail.com?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyText)}`;

  return { subject, bodyText, mailtoHref };
}
