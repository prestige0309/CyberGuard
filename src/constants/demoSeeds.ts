/**
 * Demo seeds for presentation purposes.
 * Call seedDemoData() once to write both profiles to localStorage,
 * then navigate directly to their results pages.
 */

import { type AssessmentResult } from "@/constants/assessmentData";

// ── Seed 1: "Chibuzor" — Near-perfect score (Low Risk) ───────────────────────
// All best-practice answers. Overall ≈ 96/100 (Low Risk)
export const DEMO_SECURE: AssessmentResult = {
  id: "demo_secure_001",
  createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
  answers: {
    // Password domain — all option "a" (score 100)
    pw1: "a", pw2: "a", pw3: "a", pw4: "a", pw5: "a", pw6: "a",
    // Phishing domain — all option "a" (score 100)
    ph1: "a", ph2: "a", ph3: "a", ph4: "a", ph5: "a", ph6: "a",
    // Device domain — all option "a" (score 100)
    dv1: "a", dv2: "a", dv3: "a", dv4: "a", dv5: "a", dv6: "a",
    // Social domain — all option "a" (score 100)
    sm1: "a", sm2: "a", sm3: "a", sm4: "a", sm5: "a", sm6: "a",
  },
  domainScores: {
    password: 100,
    phishing: 100,
    device: 100,
    social: 100,
  },
  overallScore: 100,
  riskLevel: "Low",
  weakestDomains: ["social", "device", "phishing", "password"],
};

// ── Seed 2: "Adaeze" — Below-average score (Critical Risk) ───────────────────
// Reflects realistic poor habits: same passwords everywhere, clicks on links,
// no antivirus, uses any public Wi-Fi, fully open social profiles.
//
// Answer scores per domain:
//   password: (0+0+0+0+0+20) / 6 = 3
//   phishing: (0+0+20+0+10+15) / 6 = 8
//   device:   (0+0+30+0+30+20) / 6 = 13
//   social:   (0+0+0+0+25+0) / 6 = 4
//
// Overall = 3×0.30 + 8×0.30 + 13×0.20 + 4×0.20
//         = 0.9 + 2.4 + 2.6 + 0.8 = 7 → Critical Risk (0–24)
export const DEMO_VULNERABLE: AssessmentResult = {
  id: "demo_vulnerable_001",
  createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
  answers: {
    // Password domain
    pw1: "d", // same password everywhere (0)
    pw2: "d", // short easy passwords (0)
    pw3: "d", // never changed (0)
    pw4: "d", // no 2FA (0)
    pw5: "d", // never checked breach (0)
    pw6: "c", // reuse with small modifications (20)
    // Phishing domain
    ph1: "d", // clicks link, logs in if page looks right (0)
    ph2: "d", // trusts inbox = safe (0)
    ph3: "c", // clicks link but won't enter info (20)
    ph4: "d", // not confident spotting fakes at all (0)
    ph5: "d", // personally been scammed (10)
    ph6: "c", // opens .exe because it's from a lecturer (15)
    // Device domain
    dv1: "d", // uses any available Wi-Fi freely (0)
    dv2: "d", // rarely installs updates (0)
    dv3: "c", // simple 4-digit PIN only (30)
    dv4: "d", // no antivirus installed (0)
    dv5: "c", // backs up only occasionally (30)
    dv6: "c", // sometimes downloads from unofficial sites (20)
    // Social media domain
    sm1: "d", // everything is public (0)
    sm2: "d", // full details including phone visible (0)
    sm3: "d", // didn't know third-party app access exists (0)
    sm4: "d", // accepts most follow/friend requests (0)
    sm5: "c", // sometimes shares location without thinking (25)
    sm6: "d", // posts freely and rarely deletes anything (0)
  },
  domainScores: {
    password: 3,   // Math.round((0+0+0+0+0+20)/6)
    phishing: 8,   // Math.round((0+0+20+0+10+15)/6)
    device: 13,  // Math.round((0+0+30+0+30+20)/6)
    social: 4,   // Math.round((0+0+0+0+25+0)/6)
  },
  overallScore: 7, // Math.round(3×0.30 + 8×0.30 + 13×0.20 + 4×0.20)
  riskLevel: "Critical",
  weakestDomains: ["password", "social", "phishing", "device"],
};

// ── Seeder function ───────────────────────────────────────────────────────────
const STORAGE_KEY = "cyberguard_assessment_submissions";

export function seedDemoData(): void {
  try {
    const existing: AssessmentResult[] = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );
    // Remove any old demo entries before re-seeding (idempotent)
    const filtered = existing.filter(
      s => s.id !== DEMO_SECURE.id && s.id !== DEMO_VULNERABLE.id
    );
    filtered.push(DEMO_SECURE, DEMO_VULNERABLE);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch {
    // fallback: overwrite entirely
    localStorage.setItem(STORAGE_KEY, JSON.stringify([DEMO_SECURE, DEMO_VULNERABLE]));
  }
}
