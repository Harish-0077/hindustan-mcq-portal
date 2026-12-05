import { MAX_ROSTER_SIZE } from '../config/exam';
import { StudentRecord } from '../types/assessment';

export const STUDENT_EMAIL_DOMAIN = 'student.hindustanuniv.ac.in';

export const VALID_STUDENT_REGEX =
  /^(23cu03900(28|31)|24cu03900(0[1-9]|[1-8][0-9]|90))@student\.hindustanuniv\.ac\.in$/i;

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function extractRollNumber(email: string): string {
  const normalized = normalizeEmail(email);
  const local = normalized.split('@')[0] || normalized;
  return local.toUpperCase();
}

export function generateDefaultRoster(): StudentRecord[] {
  const now = new Date().toISOString();
  const emails: string[] = [
    `23cu0390028@${STUDENT_EMAIL_DOMAIN}`,
    `23cu0390031@${STUDENT_EMAIL_DOMAIN}`,
  ];

  for (let i = 1; i <= 90; i++) {
    const suffix = String(i).padStart(4, '0');
    emails.push(`24cu039${suffix}@${STUDENT_EMAIL_DOMAIN}`);
  }

  return emails.map((email) => ({
    email,
    rollNumber: extractRollNumber(email),
    studentName: '',
    accessStatus: 'Allowed',
    attemptStatus: 'Not Attempted',
    score: null,
    totalQuestions: 10,
    percentage: null,
    attemptedCount: null,
    unansweredCount: null,
    timeTakenSeconds: null,
    violationReason: null,
    submittedAt: null,
    updatedAt: now,
  }));
}

/**
 * Parses bulk-pasted emails or roll numbers (newline, comma, whitespace, or semicolon delimited).
 * Normalizes bare roll numbers to `@student.hindustanuniv.ac.in` and limits to MAX_ROSTER_SIZE (92).
 */
export function parseBulkRosterInput(raw: string): {
  validEmails: string[];
  invalidEntries: string[];
} {
  const tokens = raw
    .split(/[\s,;]+/)
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);

  const seen = new Set<string>();
  const validEmails: string[] = [];
  const invalidEntries: string[] = [];

  const emailRegex = /^[a-z0-9._-]+@student\.hindustanuniv\.ac\.in$/;
  const rollRegex = /^[a-z0-9._-]+$/;

  for (const token of tokens) {
    let candidate = token;
    if (!candidate.includes('@') && rollRegex.test(candidate)) {
      candidate = `${candidate}@${STUDENT_EMAIL_DOMAIN}`;
    }

    if (!emailRegex.test(candidate)) {
      invalidEntries.push(token);
      continue;
    }

    if (!seen.has(candidate) && validEmails.length < MAX_ROSTER_SIZE) {
      seen.add(candidate);
      validEmails.push(candidate);
    }
  }

  return { validEmails, invalidEntries };
}
