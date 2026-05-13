import { useEffect, useState } from "react";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from "recharts";
import { getRiskLevel } from "@/constants/quizData";

const DEFAULT_CATEGORY_SCORES: Record<string, number> = {
  Passwords: 45,
  Browsing: 70,
  Devices: 60,
  Social: 55,
  Email: 80,
  Network: 50,
};

export default function RiskGauge() {
  const [displayScore, setDisplayScore] = useState(0);

  const quizResult = (() => {
    try {
      return JSON.parse(localStorage.getItem("cyberguard_quiz_result") || "null");
    } catch {
      return null;
    }
  })();

  const score = quizResult?.totalScore ?? 64;
  const categoryScores = quizResult?.categoryScores ?? DEFAULT_CATEGORY_SCORES;
  const risk = getRiskLevel(score);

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
            {risk.label} RISK
          </div>
        </div>

        {/* Category bars */}
        <div className="space-y-2.5">
          {Object.entries(categoryScores).map(([cat, val]) => {
            const s = val as number;
            const c = s >= 70 ? "#16a34a" : s >= 45 ? "#d97706" : "#ef4444";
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

        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            { color: "#16a34a", label: "Strong (70+)" },
            { color: "#d97706", label: "Fair (45–69)" },
            { color: "#ef4444", label: "Weak (<45)" },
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
