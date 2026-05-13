import type { QuizQuestion } from "@/types";

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    category: "Passwords",
    question: "How do you manage your passwords across different accounts?",
    options: [
      { id: "a", text: "I use a dedicated password manager (1Password, Bitwarden, etc.)", score: 100 },
      { id: "b", text: "I use my browser's built-in password manager", score: 70 },
      { id: "c", text: "I use a few different passwords I've memorized", score: 35 },
      { id: "d", text: "I use the same password or slight variations everywhere", score: 0 },
    ],
  },
  {
    id: 2,
    category: "Authentication",
    question: "Do you use Two-Factor Authentication (2FA) on your important accounts?",
    options: [
      { id: "a", text: "Yes, on all critical accounts (email, banking, work)", score: 100 },
      { id: "b", text: "Yes, on some accounts but not all", score: 65 },
      { id: "c", text: "Only when it's required by the service", score: 30 },
      { id: "d", text: "No, I find it too inconvenient", score: 0 },
    ],
  },
  {
    id: 3,
    category: "Network",
    question: "How do you handle public Wi-Fi networks (coffee shops, airports)?",
    options: [
      { id: "a", text: "I use a VPN whenever I connect to public Wi-Fi", score: 100 },
      { id: "b", text: "I only do basic browsing — no banking or sensitive work", score: 60 },
      { id: "c", text: "I sometimes check emails or bank accounts on public Wi-Fi", score: 25 },
      { id: "d", text: "I connect freely without any precautions", score: 0 },
    ],
  },
  {
    id: 4,
    category: "Devices",
    question: "How quickly do you install software and OS updates?",
    options: [
      { id: "a", text: "Immediately — I have auto-update enabled", score: 100 },
      { id: "b", text: "Within a few days of release", score: 75 },
      { id: "c", text: "Only when my device reminds me repeatedly", score: 35 },
      { id: "d", text: "I rarely update unless something breaks", score: 0 },
    ],
  },
  {
    id: 5,
    category: "Email",
    question: "You receive an urgent email from your bank asking you to verify your account. What do you do?",
    options: [
      { id: "a", text: "I go directly to the bank's website by typing the URL myself", score: 100 },
      { id: "b", text: "I check the sender's email carefully before clicking anything", score: 75 },
      { id: "c", text: "I click the link but check the URL before entering details", score: 30 },
      { id: "d", text: "I click the link and enter my details if it looks real", score: 0 },
    ],
  },
  {
    id: 6,
    category: "Social",
    question: "What are your social media privacy settings like?",
    options: [
      { id: "a", text: "Everything is private — only friends/connections can see my posts", score: 100 },
      { id: "b", text: "Mostly private — I've reviewed and customized settings", score: 70 },
      { id: "c", text: "Default settings — I haven't changed much", score: 30 },
      { id: "d", text: "Everything is public — I like sharing openly", score: 10 },
    ],
  },
  {
    id: 7,
    category: "Devices",
    question: "Are your devices (phone, laptop) encrypted and protected?",
    options: [
      { id: "a", text: "Yes — full disk encryption, strong PIN/password, and screen lock", score: 100 },
      { id: "b", text: "I use a PIN/password but haven't checked encryption", score: 60 },
      { id: "c", text: "I use a simple PIN or pattern, nothing else", score: 25 },
      { id: "d", text: "No lock or protection — too inconvenient", score: 0 },
    ],
  },
  {
    id: 8,
    category: "Browsing",
    question: "How often do you back up your important data?",
    options: [
      { id: "a", text: "Automatically — cloud + local backup runs regularly", score: 100 },
      { id: "b", text: "Monthly to an external drive or cloud service", score: 70 },
      { id: "c", text: "Occasionally when I remember", score: 30 },
      { id: "d", text: "Never — I hope nothing bad happens", score: 0 },
    ],
  },
];

export const categoryWeights: Record<string, number> = {
  Passwords: 1.2,
  Authentication: 1.2,
  Email: 1.1,
  Network: 1.0,
  Devices: 1.0,
  Social: 0.9,
  Browsing: 0.9,
};

export const riskLevels = {
  CRITICAL: { min: 0, max: 30, label: "CRITICAL", color: "#ef4444", bg: "bg-red-950", border: "border-red-800", textColor: "text-cyber-danger" },
  HIGH: { min: 31, max: 55, label: "HIGH", color: "#f59e0b", bg: "bg-amber-950", border: "border-amber-800", textColor: "text-cyber-warning" },
  MODERATE: { min: 56, max: 75, label: "MODERATE", color: "#eab308", bg: "bg-yellow-950", border: "border-yellow-800", textColor: "text-yellow-400" },
  LOW: { min: 76, max: 100, label: "LOW", color: "#10b981", bg: "bg-emerald-950", border: "border-emerald-800", textColor: "text-cyber-success" },
};

export const getRiskLevel = (score: number) => {
  if (score <= 30) return riskLevels.CRITICAL;
  if (score <= 55) return riskLevels.HIGH;
  if (score <= 75) return riskLevels.MODERATE;
  return riskLevels.LOW;
};

export const weakAreaRecommendations: Record<string, { title: string; tips: string[] }> = {
  Passwords: {
    title: "Password Hygiene Needs Improvement",
    tips: [
      "Install Bitwarden or 1Password — generate unique 20+ character passwords for every site",
      "Never reuse passwords — one breach can compromise all your accounts",
      "Use passphrase-style passwords for accounts you type manually",
    ],
  },
  Authentication: {
    title: "Enable Two-Factor Authentication",
    tips: [
      "Install an authenticator app like Authy or Google Authenticator",
      "Enable 2FA on email, banking, and social media first",
      "Prefer authenticator apps over SMS for stronger security",
    ],
  },
  Network: {
    title: "Public Wi-Fi Puts You at Risk",
    tips: [
      "Subscribe to a reputable VPN service (Mullvad, ProtonVPN)",
      "Avoid accessing sensitive accounts on public networks",
      "Use your phone's hotspot instead of public Wi-Fi for critical tasks",
    ],
  },
  Devices: {
    title: "Device Security Requires Attention",
    tips: [
      "Enable BitLocker (Windows) or FileVault (Mac) for full disk encryption",
      "Set auto-updates to install automatically on all devices",
      "Use a strong alphanumeric PIN — avoid simple 4-digit codes",
    ],
  },
  Email: {
    title: "Phishing Awareness Is Critical",
    tips: [
      "Always verify sender email addresses carefully — not just display names",
      "Never click links in unexpected emails — navigate directly to websites",
      "Use email filters and report phishing attempts to your provider",
    ],
  },
  Social: {
    title: "Social Media Privacy Settings Need Review",
    tips: [
      "Set all posts to 'Friends Only' or 'Private' immediately",
      "Remove personal info like phone number and address from profiles",
      "Audit which apps have access to your social accounts",
    ],
  },
  Browsing: {
    title: "Data Backup Strategy Needed",
    tips: [
      "Set up automatic backups using Backblaze or similar cloud service",
      "Follow the 3-2-1 rule: 3 copies, 2 media types, 1 offsite",
      "Test your backups — an untested backup is not a backup",
    ],
  },
};
