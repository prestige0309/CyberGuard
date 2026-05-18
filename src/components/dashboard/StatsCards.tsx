import { useEffect, useState } from "react";
import { Shield, TrendingDown, CheckSquare, Calendar } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  color: string;
  borderColor: string;
  delay: number;
}

function StatCard({ icon, label, value, sub, color, borderColor, delay }: StatCardProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div
      className="rounded-2xl p-5 bg-white transition-all duration-500"
      style={{
        border: `1px solid ${borderColor}`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        boxShadow: `0 2px 8px rgba(0,0,0,0.04)`,
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${color}18`, border: `1px solid ${color}30` }}
        >
          {icon}
        </div>
      </div>
      <div className="text-2xl font-black font-mono mb-1" style={{ color }}>
        {value}
      </div>
      <div className="text-sm font-semibold text-slate-700 mb-0.5">{label}</div>
      <div className="text-xs text-slate-400">{sub}</div>
    </div>
  );
}

export default function StatsCards() {
  const { user } = useAuth();

  const quizResult = (() => {
    try {
      const submissions = JSON.parse(localStorage.getItem("cyberguard_assessment_submissions") || "[]");
      if (submissions.length > 0) return { totalScore: submissions[submissions.length - 1].overallScore };
      return JSON.parse(localStorage.getItem("cyberguard_quiz_result") || "null");
    } catch {
      return null;
    }
  })();

  const completedTips = (() => {
    try {
      return JSON.parse(localStorage.getItem("cyberguard_completed_tips") || "[]").length;
    } catch {
      return 0;
    }
  })();

  const riskScore = quizResult?.totalScore ?? null;
  const scoreColor = riskScore === null ? "#94a3b8" : riskScore >= 75 ? "#16a34a" : riskScore >= 50 ? "#d97706" : riskScore >= 25 ? "#ea580c" : "#dc2626";

  const daysSinceJoin = user?.createdAt
    ? Math.floor((Date.now() - new Date(user.createdAt).getTime()) / (1000 * 60 * 60 * 24))
    : 1;

  const cards = [
    {
      icon: <Shield size={18} style={{ color: scoreColor }} />,
      label: "Cyber Risk Score",
      value: riskScore !== null ? `${riskScore}/100` : "N/A",
      sub: riskScore === null ? "Take the assessment" : riskScore >= 75 ? "Low risk — Keep it up!" : riskScore >= 50 ? "Medium — Room to improve" : riskScore >= 25 ? "High risk — Act now" : "Critical — Urgent action needed",
      color: scoreColor,
      borderColor: `${scoreColor}40`,
    },
    {
      icon: <TrendingDown size={18} style={{ color: "#ef4444" }} />,
      label: "Active Threats",
      value: "3",
      sub: "↑ 1 new since yesterday",
      color: "#ef4444",
      borderColor: "rgba(239,68,68,0.25)",
    },
    {
      icon: <CheckSquare size={18} style={{ color: "#16a34a" }} />,
      label: "Tips Completed",
      value: `${completedTips}/30`,
      sub: `${Math.round((completedTips / 30) * 100)}% of checklist done`,
      color: "#16a34a",
      borderColor: "rgba(22,163,74,0.25)",
    },
    {
      icon: <Calendar size={18} style={{ color: "rgb(30,58,138)" }} />,
      label: "Days Protected",
      value: `${Math.max(daysSinceJoin, 1)}`,
      sub: `Member since ${new Date(user?.createdAt || Date.now()).toLocaleDateString("en-US", { month: "short", year: "numeric" })}`,
      color: "rgb(30,58,138)",
      borderColor: "rgba(30,58,138,0.25)",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <StatCard key={card.label} {...card} delay={i * 100} />
      ))}
    </div>
  );
}
