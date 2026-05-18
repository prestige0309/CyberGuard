import { useEffect, useState } from "react";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from "recharts";
import { Link } from "react-router-dom";
import { DOMAINS, RISK_META, type DomainKey } from "@/constants/assessmentData";

const DEFAULT_DOMAIN_SCORES: Record<string, number> = {
  "Password Security": 50,
  "Phishing & Scam Awareness": 50,
  "Device & Network Security": 50,
  "Social Media Privacy": 50,
};

function getRiskFromAssessment(overallScore: number | null) {
  if (overallScore === null) return RISK_META["Medium"];
  if (overallScore >= 75) return RISK_META["Low"];
  if (overallScore >= 50) return RISK_META["Medium"];
  if (overallScore >= 25) return RISK_META["High"];
  return RISK_META["Critical"];
}

export default function RiskGauge() {
  const [displayScore, setDisplayScore] = useState(0);

  const assessmentResult = (() => {
    try {
      const submissions = JSON.parse(localStorage.getItem("cyberguard_assessment_submissions") || "[]");
      return submissions.length > 0 ? submissions[submissions.length - 1] : null;
    } catch {
      return null;
    }
  })();

  const score = assessmentResult?.overallScore ?? 50;
  const hasRealData = assessmentResult !== null;

  const categoryScores: Record<string, number> = assessmentResult?.domainScores
    ? Object.fromEntries(
      DOMAINS.map(d => [d.label, assessmentResult.domainScores[d.key as DomainKey] ?? 0])
    )
    : DEFAULT_DOMAIN_SCORES;

  const risk = getRiskFromAssessment(assessmentResult?.overallScore ?? null);

  useEffect(() => {
    let current = 0;
    const step = score / 40;
    const timer = setInterval(() => {
      current = Math.min(current + step, score);
      setDisplayScore(Math.round(current));
      if (current >= score) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, [score]);

  const radius = 90;
  const circumference = Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const radarData = Object.entries(categoryScores).map(([category, val]) => ({
    category,
    score: val as number,
    fullMark: 100,
  }));

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Gauge */}
      <div className="rounded-2xl p-6 bg-white border border-gray-200 shadow-sm">
        <h2 className="text-sm font-bold text-slate-700 mb-5 uppercase tracking-wider">Risk Score Gauge</h2>

        <div className="flex flex-col items-center mb-6">
          <svg width="240" height="140" viewBox="0 0 240 140">
            {/* Background arc */}
            <path
              d="M 20 120 A 100 100 0 0 1 220 120"
              fill="none"
              stroke="rgb(229,231,235)"
              strokeWidth="16"
              strokeLinecap="round"
            />
            {/* Score arc */}
            <path
              d="M 20 120 A 100 100 0 0 1 220 120"
              fill="none"
              stroke={risk.color}
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{
                transition: "stroke-dashoffset 1.8s ease-out",
              }}
            />
            {/* Center score */}
            <text x="120" y="105" textAnchor="middle" fill="#1e293b" fontSize="38" fontWeight="800" fontFamily="JetBrains Mono">
              {displayScore}
            </text>
            <text x="120" y="125" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="Inter">
              out of 100
            </text>
          </svg>

          <div
            className="px-4 py-1.5 rounded-full font-mono font-black text-sm tracking-widest border"
            style={{
              background: `${risk.color}12`,
              borderColor: `${risk.color}40`,
              color: risk.color,
            }}
          >
            {risk.label.toUpperCase()}
          </div>
          {!hasRealData && (
            <Link
              to="/assessment"
              className="mt-3 text-xs text-blue-700 font-semibold hover:underline"
            >
              Take assessment to see your real score →
            </Link>
          )}
        </div>

        {/* Category bars */}
        <div className="space-y-2.5">
          {Object.entries(categoryScores).map(([cat, val]) => {
            const s = val as number;
            const c = s >= 75 ? "#16a34a" : s >= 50 ? "#d97706" : s >= 25 ? "#ea580c" : "#dc2626";
            return (
              <div key={cat}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500">{cat}</span>
                  <span className="font-mono font-bold" style={{ color: c }}>{s}</span>
                </div>
                <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{ width: `${s}%`, background: c }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Radar */}
      <div className="rounded-2xl p-6 bg-white border border-gray-200 shadow-sm">
        <h2 className="text-sm font-bold text-slate-700 mb-5 uppercase tracking-wider">Security Profile Radar</h2>
        <ResponsiveContainer width="100%" height={260}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="rgba(30,58,138,0.08)" />
            <PolarAngleAxis
              dataKey="category"
              tick={{ fill: "#64748b", fontSize: 11, fontFamily: "Inter" }}
            />
            <Radar
              name="Score"
              dataKey="score"
              stroke="rgb(30,58,138)"
              fill="rgba(30,58,138,0.1)"
              strokeWidth={2}
              dot={{ fill: "rgb(30,58,138)", r: 3 }}
            />
          </RadarChart>
        </ResponsiveContainer>

        <div className="mt-4 grid grid-cols-2 gap-2">
          {[
            { color: "#16a34a", label: "Good (75+)" },
            { color: "#d97706", label: "Fair (50–74)" },
            { color: "#ea580c", label: "Weak (25–49)" },
            { color: "#dc2626", label: "Critical (<25)" },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: color }} />
              <span className="text-xs text-slate-500">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
