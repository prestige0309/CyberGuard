export interface ActivityItem {
  id: string;
  icon: string;
  action: string;
  detail: string;
  timestamp: string;
  color: string;
}

export const sampleActivity: ActivityItem[] = [
  {
    id: "a1",
    icon: "🛡️",
    action: "Completed Risk Assessment",
    detail: "Scored 64/100 — Moderate Risk level",
    timestamp: "2026-03-31T14:00:00Z",
    color: "#00d4ff",
  },
  {
    id: "a2",
    icon: "🔔",
    action: "Enabled 2FA Reminder",
    detail: "Authentication reminder set for weekly check-in",
    timestamp: "2026-03-30T10:30:00Z",
    color: "#7c3aed",
  },
  {
    id: "a3",
    icon: "📚",
    action: "Reviewed Phishing Threats",
    detail: "Read 3 articles in the Threat Library",
    timestamp: "2026-03-29T16:15:00Z",
    color: "#f59e0b",
  },
  {
    id: "a4",
    icon: "✅",
    action: "Completed Security Tips",
    detail: "Marked 5 protection tips as done",
    timestamp: "2026-03-28T09:45:00Z",
    color: "#10b981",
  },
  {
    id: "a5",
    icon: "👤",
    action: "Updated Profile",
    detail: "Updated bio and avatar settings",
    timestamp: "2026-03-27T13:20:00Z",
    color: "#00d4ff",
  },
  {
    id: "a6",
    icon: "🔐",
    action: "Account Created",
    detail: "Welcome to CyberGuard — your digital guardian",
    timestamp: "2026-03-25T08:00:00Z",
    color: "#7c3aed",
  },
];
