// ── Domain definitions ───────────────────────────────────────────────────────
export type DomainKey = "password" | "phishing" | "device" | "social";

export interface DomainMeta {
  key: DomainKey;
  label: string;
  weight: number; // must sum to 1.0
  icon: string;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

export const DOMAINS: DomainMeta[] = [
  {
    key: "password",
    label: "Password Security",
    weight: 0.30,
    icon: "🔐",
    description: "How well you manage and protect your passwords",
    color: "#1e3a8a",
    bgColor: "#eff6ff",
    borderColor: "#bfdbfe",
  },
  {
    key: "phishing",
    label: "Phishing & Scam Awareness",
    weight: 0.30,
    icon: "🎣",
    description: "Your ability to identify and avoid phishing attacks",
    color: "#7e22ce",
    bgColor: "#f5f3ff",
    borderColor: "#ddd6fe",
  },
  {
    key: "device",
    label: "Device & Network Security",
    weight: 0.20,
    icon: "💻",
    description: "How well your devices and network connections are protected",
    color: "#065f46",
    bgColor: "#ecfdf5",
    borderColor: "#a7f3d0",
  },
  {
    key: "social",
    label: "Social Media Privacy",
    weight: 0.20,
    icon: "📱",
    description: "How much personal data you expose through social media",
    color: "#92400e",
    bgColor: "#fffbeb",
    borderColor: "#fde68a",
  },
];

// ── Question types ────────────────────────────────────────────────────────────
export interface AssessmentOption {
  id: string;
  text: string;
  score: number; // 0–100 (higher = safer)
}

export interface AssessmentQuestion {
  id: string;
  domain: DomainKey;
  question: string;
  options: AssessmentOption[];
}

// ── Questions (24 total: 6 per domain) ───────────────────────────────────────
export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  // ── PASSWORD SECURITY (6 questions) ──────────────────────────────────────
  {
    id: "pw1",
    domain: "password",
    question: "How do you manage passwords across your online accounts?",
    options: [
      { id: "a", text: "I use a dedicated password manager (e.g. Bitwarden, 1Password)", score: 100 },
      { id: "b", text: "I use my browser's saved passwords", score: 65 },
      { id: "c", text: "I memorize a few different passwords", score: 30 },
      { id: "d", text: "I use the same password (or slight variations) everywhere", score: 0 },
    ],
  },
  {
    id: "pw2",
    domain: "password",
    question: "How long and complex are your passwords for important accounts (email, banking)?",
    options: [
      { id: "a", text: "16+ characters with uppercase, numbers, and symbols", score: 100 },
      { id: "b", text: "10–15 characters with a mix of characters", score: 70 },
      { id: "c", text: "8–9 characters, mostly letters and numbers", score: 35 },
      { id: "d", text: "Short words or names I can easily remember", score: 0 },
    ],
  },
  {
    id: "pw3",
    domain: "password",
    question: "How often do you change your passwords for important accounts?",
    options: [
      { id: "a", text: "Only after a breach alert — I rely on unique passwords instead", score: 100 },
      { id: "b", text: "Every few months as a routine", score: 70 },
      { id: "c", text: "Once a year or less", score: 35 },
      { id: "d", text: "I have never changed my passwords", score: 0 },
    ],
  },
  {
    id: "pw4",
    domain: "password",
    question: "Do you use Two-Factor Authentication (2FA) on your important accounts?",
    options: [
      { id: "a", text: "Yes, on all critical accounts using an authenticator app", score: 100 },
      { id: "b", text: "Yes, on some accounts via SMS", score: 65 },
      { id: "c", text: "Only when forced by the service", score: 25 },
      { id: "d", text: "No, I find it too inconvenient", score: 0 },
    ],
  },
  {
    id: "pw5",
    domain: "password",
    question: "Have you ever checked if your email or password appeared in a data breach?",
    options: [
      { id: "a", text: "Yes, I regularly check sites like HaveIBeenPwned.com", score: 100 },
      { id: "b", text: "Yes, once or twice", score: 65 },
      { id: "c", text: "I heard about it but never checked", score: 25 },
      { id: "d", text: "No — I did not know this was possible", score: 0 },
    ],
  },
  {
    id: "pw6",
    domain: "password",
    question: "What do you do when a website or app asks you to create a new account?",
    options: [
      { id: "a", text: "I generate a unique strong password and save it in my password manager", score: 100 },
      { id: "b", text: "I create a new unique password that I try to remember", score: 60 },
      { id: "c", text: "I reuse a favourite password with small modifications", score: 20 },
      { id: "d", text: "I reuse my main password for convenience", score: 0 },
    ],
  },

  // ── PHISHING & SCAM AWARENESS (6 questions) ──────────────────────────────
  {
    id: "ph1",
    domain: "phishing",
    question: "You receive an urgent email from your bank asking you to verify your account. What do you do?",
    options: [
      { id: "a", text: "Ignore the email and go directly to the bank website by typing the URL myself", score: 100 },
      { id: "b", text: "Carefully check the sender's email address and hover over the link before clicking", score: 70 },
      { id: "c", text: "Click the link and check the URL before entering any details", score: 25 },
      { id: "d", text: "Click the link and log in if the page looks like my bank", score: 0 },
    ],
  },
  {
    id: "ph2",
    domain: "phishing",
    question: "Which of the following is the best way to verify an email is legitimate?",
    options: [
      { id: "a", text: "Check the actual sender domain — not just the display name", score: 100 },
      { id: "b", text: "Look for spelling errors or suspicious links in the email", score: 75 },
      { id: "c", text: "See if the email logo and branding look correct", score: 30 },
      { id: "d", text: "If it came to my inbox, it is probably safe", score: 0 },
    ],
  },
  {
    id: "ph3",
    domain: "phishing",
    question: "You receive a WhatsApp message from an unknown number saying you have won a prize and need to click a link. What do you do?",
    options: [
      { id: "a", text: "Delete/ignore it — this is a classic scam pattern", score: 100 },
      { id: "b", text: "Search online to verify the company before clicking", score: 70 },
      { id: "c", text: "Click the link to see what it is, but not enter personal info", score: 20 },
      { id: "d", text: "Click the link and follow the instructions to claim the prize", score: 0 },
    ],
  },
  {
    id: "ph4",
    domain: "phishing",
    question: "How confident are you in identifying a fake / spoofed website?",
    options: [
      { id: "a", text: "Very confident — I always check the URL, padlock, and certificate", score: 100 },
      { id: "b", text: "Fairly confident — I check the URL but not always the certificate", score: 65 },
      { id: "c", text: "Somewhat — I can spot obvious fakes but not subtle ones", score: 30 },
      { id: "d", text: "Not confident — I rely on the site looking normal", score: 0 },
    ],
  },
  {
    id: "ph5",
    domain: "phishing",
    question: "Have you or anyone you know ever been a victim of a phishing or online scam in Nigeria?",
    options: [
      { id: "a", text: "No — and I actively educate others about scam tactics", score: 100 },
      { id: "b", text: "No — but I know it is common and stay cautious", score: 70 },
      { id: "c", text: "Someone close to me has been scammed", score: 40 },
      { id: "d", text: "Yes, I or someone in my family was directly scammed", score: 10 },
    ],
  },
  {
    id: "ph6",
    domain: "phishing",
    question: "A lecturer sends an email with an attachment called 'Exam Timetable.exe'. What do you do?",
    options: [
      { id: "a", text: "Do NOT open it — .exe files sent via email are a major red flag", score: 100 },
      { id: "b", text: "Scan it with antivirus before opening", score: 70 },
      { id: "c", text: "Open it since it came from a known lecturer", score: 15 },
      { id: "d", text: "Open it immediately to check my timetable", score: 0 },
    ],
  },

  // ── DEVICE & NETWORK SECURITY (6 questions) ──────────────────────────────
  {
    id: "dv1",
    domain: "device",
    question: "How do you connect to the internet when using sensitive apps (banking, email) away from home?",
    options: [
      { id: "a", text: "I use my mobile data or a trusted VPN on public Wi-Fi", score: 100 },
      { id: "b", text: "I avoid sensitive apps when on public Wi-Fi", score: 70 },
      { id: "c", text: "I use public Wi-Fi but try to be careful", score: 25 },
      { id: "d", text: "I freely use any available Wi-Fi without concern", score: 0 },
    ],
  },
  {
    id: "dv2",
    domain: "device",
    question: "How often do you install software/OS updates on your phone or laptop?",
    options: [
      { id: "a", text: "Immediately — auto-update is enabled on all my devices", score: 100 },
      { id: "b", text: "Within a few days when I have time", score: 75 },
      { id: "c", text: "Only when my device repeatedly reminds me", score: 30 },
      { id: "d", text: "Rarely — I update only when something breaks", score: 0 },
    ],
  },
  {
    id: "dv3",
    domain: "device",
    question: "Is your phone or laptop protected with a strong lock screen?",
    options: [
      { id: "a", text: "Yes — strong PIN/password (6+ digits or alphanumeric) plus biometrics", score: 100 },
      { id: "b", text: "Yes — I use a PIN or fingerprint", score: 65 },
      { id: "c", text: "A simple 4-digit PIN or pattern only", score: 30 },
      { id: "d", text: "No screen lock — I find it inconvenient", score: 0 },
    ],
  },
  {
    id: "dv4",
    domain: "device",
    question: "Do you have antivirus / security software installed and active on your devices?",
    options: [
      { id: "a", text: "Yes — paid or reputable free antivirus that is kept updated", score: 100 },
      { id: "b", text: "Yes — I use the built-in protection (Windows Defender, etc.)", score: 70 },
      { id: "c", text: "I had one but it expired and I never renewed it", score: 20 },
      { id: "d", text: "No antivirus — I have never installed one", score: 0 },
    ],
  },
  {
    id: "dv5",
    domain: "device",
    question: "How do you handle backups of important files (assignments, personal documents)?",
    options: [
      { id: "a", text: "Automatic cloud + local backup (e.g. Google Drive + USB)", score: 100 },
      { id: "b", text: "I regularly back up to cloud storage or an external drive", score: 75 },
      { id: "c", text: "Occasionally — I backup only when I remember", score: 30 },
      { id: "d", text: "I never back up — all my files are only on one device", score: 0 },
    ],
  },
  {
    id: "dv6",
    domain: "device",
    question: "Do you download apps or software only from official / trusted sources?",
    options: [
      { id: "a", text: "Always — only official app stores or vendor websites", score: 100 },
      { id: "b", text: "Mostly — I occasionally use trusted third-party sites", score: 65 },
      { id: "c", text: "Sometimes I download from unofficial sites to get free versions", score: 20 },
      { id: "d", text: "I download from anywhere — wherever is easiest", score: 0 },
    ],
  },

  // ── SOCIAL MEDIA PRIVACY (6 questions) ───────────────────────────────────
  {
    id: "sm1",
    domain: "social",
    question: "What are your default privacy settings on social media (Facebook, Instagram, X/Twitter)?",
    options: [
      { id: "a", text: "Everything private — only approved friends/followers can see my posts", score: 100 },
      { id: "b", text: "Mostly private — I have reviewed and customized my settings", score: 70 },
      { id: "c", text: "Default settings — I have not changed much", score: 25 },
      { id: "d", text: "Everything is public — I want maximum reach", score: 0 },
    ],
  },
  {
    id: "sm2",
    domain: "social",
    question: "What personal information do you have publicly visible on your social media profiles?",
    options: [
      { id: "a", text: "Minimal — no phone number, address, or school details visible", score: 100 },
      { id: "b", text: "Some — my name and institution are visible but not contact details", score: 65 },
      { id: "c", text: "Quite a bit — phone, school, and hometown are visible", score: 25 },
      { id: "d", text: "Everything — full details including address and phone number", score: 0 },
    ],
  },
  {
    id: "sm3",
    domain: "social",
    question: "Do you regularly review which third-party apps have access to your social media accounts?",
    options: [
      { id: "a", text: "Yes — I review and revoke unnecessary app access regularly", score: 100 },
      { id: "b", text: "Occasionally — I check every few months", score: 65 },
      { id: "c", text: "I have done it once or twice but not regularly", score: 30 },
      { id: "d", text: "No — I did not know this was possible", score: 0 },
    ],
  },
  {
    id: "sm4",
    domain: "social",
    question: "How careful are you about accepting friend/follow requests from people you do not know?",
    options: [
      { id: "a", text: "Very careful — I only accept people I know personally", score: 100 },
      { id: "b", text: "Fairly careful — I check their profile before accepting", score: 70 },
      { id: "c", text: "I sometimes accept if they have mutual friends", score: 35 },
      { id: "d", text: "I accept most requests — more connections is better", score: 0 },
    ],
  },
  {
    id: "sm5",
    domain: "social",
    question: "Do you share your real-time location or geotag your posts on social media?",
    options: [
      { id: "a", text: "Never — I always have location services off for social apps", score: 100 },
      { id: "b", text: "Rarely — only for special events with trusted audiences", score: 65 },
      { id: "c", text: "Sometimes — I do not think much about it", score: 25 },
      { id: "d", text: "Frequently — I like letting people know where I am", score: 0 },
    ],
  },
  {
    id: "sm6",
    domain: "social",
    question: "Have you ever posted content on social media that could be used against you (sensitive photos, complaints about your institution, etc.)?",
    options: [
      { id: "a", text: "No — I am careful about what I post and regularly audit my history", score: 100 },
      { id: "b", text: "Rarely — I sometimes post impulsively but usually remove it", score: 65 },
      { id: "c", text: "Occasionally — I do not always think about long-term consequences", score: 25 },
      { id: "d", text: "Regularly — I post freely and rarely delete anything", score: 0 },
    ],
  },
];

// ── Scoring engine ────────────────────────────────────────────────────────────
export interface DomainScores {
  password: number;
  phishing: number;
  device: number;
  social: number;
}

export interface AssessmentResult {
  id: string;
  createdAt: string;
  answers: Record<string, string>; // questionId → optionId
  domainScores: DomainScores;
  overallScore: number;
  riskLevel: "Low" | "Medium" | "High" | "Critical";
  weakestDomains: DomainKey[]; // sorted weakest first
}

export function computeScores(answers: Record<string, string>): Omit<AssessmentResult, "id" | "createdAt" | "answers"> {
  const domainTotals: Record<DomainKey, { sum: number; count: number }> = {
    password: { sum: 0, count: 0 },
    phishing: { sum: 0, count: 0 },
    device: { sum: 0, count: 0 },
    social: { sum: 0, count: 0 },
  };

  for (const q of ASSESSMENT_QUESTIONS) {
    const selectedId = answers[q.id];
    if (!selectedId) continue;
    const option = q.options.find(o => o.id === selectedId);
    if (!option) continue;
    domainTotals[q.domain].sum += option.score;
    domainTotals[q.domain].count += 1;
  }

  const domainScores: DomainScores = {
    password: domainTotals.password.count > 0 ? Math.round(domainTotals.password.sum / domainTotals.password.count) : 0,
    phishing: domainTotals.phishing.count > 0 ? Math.round(domainTotals.phishing.sum / domainTotals.phishing.count) : 0,
    device: domainTotals.device.count > 0 ? Math.round(domainTotals.device.sum / domainTotals.device.count) : 0,
    social: domainTotals.social.count > 0 ? Math.round(domainTotals.social.sum / domainTotals.social.count) : 0,
  };

  const overallScore = Math.round(
    DOMAINS.reduce((sum, d) => sum + domainScores[d.key] * d.weight, 0)
  );

  const riskLevel = getRiskLabel(overallScore);

  const weakestDomains = (Object.keys(domainScores) as DomainKey[])
    .sort((a, b) => domainScores[a] - domainScores[b]);

  return { domainScores, overallScore, riskLevel, weakestDomains };
}

export function getRiskLabel(score: number): "Low" | "Medium" | "High" | "Critical" {
  if (score >= 75) return "Low";
  if (score >= 50) return "Medium";
  if (score >= 25) return "High";
  return "Critical";
}

export const RISK_META: Record<string, { label: string; color: string; bg: string; border: string; textColor: string; description: string }> = {
  Low: {
    label: "Low Risk",
    color: "#16a34a",
    bg: "bg-green-50",
    border: "border-green-300",
    textColor: "text-green-700",
    description: "You demonstrate strong cybersecurity habits. Keep it up and stay updated.",
  },
  Medium: {
    label: "Medium Risk",
    color: "#d97706",
    bg: "bg-amber-50",
    border: "border-amber-300",
    textColor: "text-amber-700",
    description: "You have some good habits but significant gaps remain. Focus on the recommendations below.",
  },
  High: {
    label: "High Risk",
    color: "#ea580c",
    bg: "bg-orange-50",
    border: "border-orange-300",
    textColor: "text-orange-700",
    description: "Your current practices expose you to serious cybersecurity risks. Act on the tips below immediately.",
  },
  Critical: {
    label: "Critical Risk",
    color: "#dc2626",
    bg: "bg-red-50",
    border: "border-red-300",
    textColor: "text-red-700",
    description: "You are highly vulnerable to cyber attacks. Urgent action is needed across multiple areas.",
  },
};

// ── Resource library ──────────────────────────────────────────────────────────
export type ResourceType = "article" | "video" | "checklist" | "tool";
export type Difficulty = "basic" | "intermediate";

export interface Tip {
  id: string;
  domain: DomainKey;
  tip: string;
  why: string;
}

export interface Resource {
  id: string;
  domain: DomainKey;
  title: string;
  url: string;
  type: ResourceType;
  difficulty: Difficulty;
  description: string;
}

export const TIPS: Tip[] = [
  // Password
  { id: "t-pw1", domain: "password", tip: "Install a free password manager (Bitwarden) and generate unique passwords for every account.", why: "Reusing passwords means one breach exposes all your accounts." },
  { id: "t-pw2", domain: "password", tip: "Enable Two-Factor Authentication (2FA) on your email and banking apps using an authenticator app, not just SMS.", why: "SMS 2FA can be bypassed through SIM-swap attacks common in Nigeria." },
  { id: "t-pw3", domain: "password", tip: "Check haveibeenpwned.com to find out if your email has appeared in a data breach.", why: "You may not know you have already been compromised." },
  { id: "t-pw4", domain: "password", tip: "Create passwords of at least 16 characters — use a passphrase like 'Lagos!Sunshine#2024' for accounts you type manually.", why: "Short passwords can be cracked in seconds with modern tools." },
  // Phishing
  { id: "t-ph1", domain: "phishing", tip: "Never click links in unexpected emails or SMS messages claiming to be your bank, JAMB, NYSC, or government. Navigate directly.", why: "Phishing is the #1 method used to steal student credentials in Nigeria." },
  { id: "t-ph2", domain: "phishing", tip: "Check the full email address (not just the display name) before trusting any message — e.g. 'security@gt-bank.phish.com' is not GTBank.", why: "Attackers easily fake display names to look legitimate." },
  { id: "t-ph3", domain: "phishing", tip: "Be suspicious of any message creating urgency ('Your account will be suspended in 24 hours!'). Legitimate organisations rarely demand immediate action.", why: "Urgency is the core tactic scammers use to bypass your critical thinking." },
  { id: "t-ph4", domain: "phishing", tip: "Never open .exe, .bat, or .zip file attachments from email unless you were explicitly expecting them — even from known contacts.", why: "Email accounts of people you know can be compromised and used to spread malware." },
  // Device
  { id: "t-dv1", domain: "device", tip: "Enable automatic software updates on your phone and laptop — most ransomware and malware exploit unpatched vulnerabilities.", why: "Security patches are released specifically to close known attack vectors." },
  { id: "t-dv2", domain: "device", tip: "Use your mobile data instead of unknown public Wi-Fi when accessing banking or email apps on campus or in cybercafés.", why: "Public Wi-Fi networks can be monitored or spoofed by attackers." },
  { id: "t-dv3", domain: "device", tip: "Set up a free Google Drive or OneDrive backup for your important academic files — losing your final year project to ransomware is preventable.", why: "Nigerian universities see ransomware attacks targeting student devices." },
  { id: "t-dv4", domain: "device", tip: "Only download apps from the Google Play Store or Apple App Store — avoid APK files from unknown websites.", why: "Unofficial APKs frequently contain spyware and banking trojans." },
  // Social
  { id: "t-sm1", domain: "social", tip: "Go to your Instagram/Facebook settings right now and set your posts to 'Friends Only' or 'Private'.", why: "Public profiles expose personal information that can be used for targeted scams." },
  { id: "t-sm2", domain: "social", tip: "Remove your phone number, home address, and secondary email from your public social media profile.", why: "This information can be used for SIM-swap fraud and social engineering." },
  { id: "t-sm3", domain: "social", tip: "Audit which third-party apps have access to your Facebook/Google/Twitter account — remove any you no longer use.", why: "Old app permissions can be exploited even after you stop using the app." },
  { id: "t-sm4", domain: "social", tip: "Think before you post — screenshots are permanent and can be used for blackmail, cyberbullying, or future employer vetting.", why: "Digital footprints are increasingly reviewed by Nigerian employers and institutions." },
];

export const RESOURCES: Resource[] = [
  // Password
  { id: "r-pw1", domain: "password", title: "Bitwarden — Free Password Manager", url: "https://bitwarden.com/", type: "tool", difficulty: "basic", description: "Free, open-source password manager trusted by millions." },
  { id: "r-pw2", domain: "password", title: "Have I Been Pwned — Breach Checker", url: "https://haveibeenpwned.com/", type: "tool", difficulty: "basic", description: "Check if your email address has appeared in known data breaches." },
  { id: "r-pw3", domain: "password", title: "Google: How to Create Strong Passwords", url: "https://safety.google/security/password-manager/", type: "article", difficulty: "basic", description: "Google's guidance on creating and managing strong passwords." },
  { id: "r-pw4", domain: "password", title: "Authy — Two-Factor Authentication App", url: "https://authy.com/", type: "tool", difficulty: "basic", description: "Free app for setting up 2FA on all your important accounts." },
  { id: "r-pw5", domain: "password", title: "NIST Password Guidelines (Plain English)", url: "https://pages.nist.gov/800-63-3/sp800-63b.html", type: "article", difficulty: "intermediate", description: "The US government's evidence-based password security recommendations." },
  // Phishing
  { id: "r-ph1", domain: "phishing", title: "Google's Phishing Quiz — Test Your Skills", url: "https://phishingquiz.withgoogle.com/", type: "tool", difficulty: "basic", description: "An interactive quiz to help you spot phishing emails from real ones." },
  { id: "r-ph2", domain: "phishing", title: "EFCC Nigeria — Online Fraud Awareness", url: "https://www.efcc.gov.ng/", type: "article", difficulty: "basic", description: "The EFCC's resources on online fraud and what to do if you are a victim." },
  { id: "r-ph3", domain: "phishing", title: "Cybercrime Watch Nigeria — Scam Database", url: "https://www.cybercrimewatch.ng/", type: "article", difficulty: "basic", description: "Nigeria-specific cybercrime awareness and active scam reports." },
  { id: "r-ph4", domain: "phishing", title: "StaySafeOnline — Phishing Guide", url: "https://staysafeonline.org/resources/phishing/", type: "article", difficulty: "basic", description: "Comprehensive phishing awareness resource from the National Cybersecurity Alliance." },
  { id: "r-ph5", domain: "phishing", title: "YouTube: How Phishing Works (Explained)", url: "https://www.youtube.com/watch?v=XBkzBrXlle0", type: "video", difficulty: "basic", description: "A clear visual explanation of how phishing attacks target individuals." },
  // Device
  { id: "r-dv1", domain: "device", title: "ProtonVPN — Free VPN for Students", url: "https://protonvpn.com/", type: "tool", difficulty: "basic", description: "Free, reputable VPN that protects your traffic on public Wi-Fi." },
  { id: "r-dv2", domain: "device", title: "Avast Free Antivirus — Device Protection", url: "https://www.avast.com/en-us/free-antivirus-download", type: "tool", difficulty: "basic", description: "Free antivirus software for Windows and Android devices." },
  { id: "r-dv3", domain: "device", title: "Google Drive — Free Cloud Backup", url: "https://drive.google.com/", type: "tool", difficulty: "basic", description: "15 GB of free cloud storage for backing up your important files." },
  { id: "r-dv4", domain: "device", title: "NCSA: Device Security Checklist", url: "https://staysafeonline.org/resources/device-security/", type: "checklist", difficulty: "basic", description: "Step-by-step checklist for securing your personal devices." },
  { id: "r-dv5", domain: "device", title: "YouTube: How to Secure Your Laptop", url: "https://www.youtube.com/watch?v=aO9-YE5UroU", type: "video", difficulty: "basic", description: "Practical video guide to securing a Windows or Mac laptop." },
  // Social
  { id: "r-sm1", domain: "social", title: "Facebook Privacy Checkup Tool", url: "https://www.facebook.com/privacy/checkup/", type: "tool", difficulty: "basic", description: "Facebook's built-in tool to review and tighten your privacy settings." },
  { id: "r-sm2", domain: "social", title: "Instagram Privacy Settings Guide", url: "https://help.instagram.com/196883487377501", type: "article", difficulty: "basic", description: "Official guide to making your Instagram account private." },
  { id: "r-sm3", domain: "social", title: "Digital Footprint Checker — Google Yourself", url: "https://www.google.com/", type: "tool", difficulty: "basic", description: "Search your own name to see what personal information is publicly visible." },
  { id: "r-sm4", domain: "social", title: "StaySafeOnline — Social Media Privacy", url: "https://staysafeonline.org/resources/social-media-privacy/", type: "article", difficulty: "intermediate", description: "Comprehensive guide to managing your social media privacy." },
  { id: "r-sm5", domain: "social", title: "YouTube: How to Protect Your Social Media Privacy", url: "https://www.youtube.com/watch?v=aHTnP_6SZSA", type: "video", difficulty: "basic", description: "Step-by-step video walkthrough for common social platforms." },
];

// ── Recommender: return top 3 tips and top 3 resources for weakest domains ───
export function getRecommendations(weakestDomains: DomainKey[]): { tips: Tip[]; resources: Resource[]; reason: string } {
  const primary = weakestDomains[0];
  const secondary = weakestDomains[1];

  const domainTips = TIPS.filter(t => t.domain === primary).slice(0, 2);
  const secondaryTips = secondary ? TIPS.filter(t => t.domain === secondary).slice(0, 1) : [];
  const tips = [...domainTips, ...secondaryTips].slice(0, 3);

  const primaryResources = RESOURCES.filter(r => r.domain === primary).slice(0, 2);
  const secondaryResources = secondary ? RESOURCES.filter(r => r.domain === secondary).slice(0, 1) : [];
  const resources = [...primaryResources, ...secondaryResources].slice(0, 3);

  const primaryLabel = DOMAINS.find(d => d.key === primary)?.label ?? primary;
  const secondaryLabel = secondary ? DOMAINS.find(d => d.key === secondary)?.label : null;

  const reason = secondaryLabel
    ? `Recommended because your ${primaryLabel} and ${secondaryLabel} scores are your two weakest areas.`
    : `Recommended because your ${primaryLabel} score is your weakest area.`;

  return { tips, resources, reason };
}

// ── Local storage persistence ─────────────────────────────────────────────────
const STORAGE_KEY = "cyberguard_assessment_submissions";

export function saveSubmission(result: AssessmentResult): void {
  try {
    const existing: AssessmentResult[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    existing.push(result);
    if (existing.length > 10) existing.shift();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // ignore storage errors
  }
}

export function getLatestSubmission(): AssessmentResult | null {
  try {
    const all: AssessmentResult[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return all.length > 0 ? all[all.length - 1] : null;
  } catch {
    return null;
  }
}

export function getSubmissionById(id: string): AssessmentResult | null {
  try {
    const all: AssessmentResult[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return all.find(s => s.id === id) ?? null;
  } catch {
    return null;
  }
}
