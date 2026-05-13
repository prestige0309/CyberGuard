export interface SampleThreat {
  id: string;
  name: string;
  icon: string;
  severity: "Critical" | "High" | "Medium";
  date: string;
  description: string;
  status: "active" | "reviewed" | "dismissed";
}

export const sampleThreats: SampleThreat[] = [
  {
    id: "at1",
    name: "Phishing Attempt Detected",
    icon: "🎣",
    severity: "Critical",
    date: "2026-03-31T14:23:00Z",
    description: "Suspicious email mimicking your bank detected in monitoring sweep.",
    status: "active",
  },
  {
    id: "at2",
    name: "Weak Password Detected",
    icon: "🔑",
    severity: "High",
    date: "2026-03-30T09:15:00Z",
    description: "One of your monitored accounts uses a password found in breach databases.",
    status: "active",
  },
  {
    id: "at3",
    name: "Public Wi-Fi Risk",
    icon: "📶",
    severity: "Medium",
    date: "2026-03-29T18:44:00Z",
    description: "Connection to unencrypted public network detected — use VPN.",
    status: "reviewed",
  },
  {
    id: "at4",
    name: "Dark Web Exposure",
    icon: "🌐",
    severity: "Critical",
    date: "2026-03-28T11:02:00Z",
    description: "Your email appears in a recent data breach. Change your password immediately.",
    status: "active",
  },
  {
    id: "at5",
    name: "Outdated Software",
    icon: "⚠️",
    severity: "Medium",
    date: "2026-03-27T08:30:00Z",
    description: "3 applications on your devices have pending critical security patches.",
    status: "reviewed",
  },
];
