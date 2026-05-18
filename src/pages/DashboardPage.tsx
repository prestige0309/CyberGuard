import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Shield, TrendingUp, AlertTriangle, CheckCircle, Target, ArrowRight } from "lucide-react";
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
} from "recharts";
import { RISK_META } from "@/constants/assessmentData";
import { allTips } from "@/constants/tips";
import type { QuizResult } from "@/types";

function getRiskLevel(score: number) {
  if (score >= 75) return RISK_META["Low"];
  if (score >= 50) return RISK_META["Medium"];
  if (score >= 25) return RISK_META["High"];
  return RISK_META["Critical"];
}

const TIPS_KEY = "cyberguard_completed_tips";

function ScoreHistoryChart({ history }: { history: QuizResult[] }) {
  if (history.length < 2) return null;
  const data = history.map((r, i) => ({
    attempt: `#${i + 1}`,
    score: r.totalScore,
    date: new Date(r.completedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
  }));

  return (
    <div className="glass-card p-6">
      <h3 className="font-bold text-white mb-4 flex items-center gap-2">
        <TrendingUp size={16} className="text-cyber-cyan" />
        Score History
      </h3>
      <ResponsiveContainer width="100%" height={140}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="date" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis domain={[0, 100]} tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: "rgba(13,21,41,0.95)",
              border: "1px solid rgba(0,212,255,0.2)",
              borderRadius: "8px",
              color: "#fff",
              fontSize: "12px",
            }}
            formatter={(val) => [`${val}/100`, "Score"]}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#00d4ff"
            strokeWidth={2}
            dot={{ fill: "#00d4ff", r: 4 }}
            activeDot={{ r: 6, strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function DashboardPage() {
  const [result, setResult] = useState<QuizResult | null>(null);
  const [history, setHistory] = useState<QuizResult[]>([]);
  const [completedTips, setCompletedTips] = useState(0);

  useEffect(() => {
    const savedResult = localStorage.getItem("cyberguard_quiz_result");
    if (savedResult) setResult(JSON.parse(savedResult));

    const savedHistory = localStorage.getItem("cyberguard_quiz_history");
    if (savedHistory) setHistory(JSON.parse(savedHistory));

    const savedTips = localStorage.getItem(TIPS_KEY);
    if (savedTips) setCompletedTips(JSON.parse(savedTips).length);
  }, []);

  if (!result) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="glass-card p-10">
            <Shield size={56} className="text-slate-700 mx-auto mb-6" />
            <h2 className="text-2xl font-bold mb-3">No Dashboard Data Yet</h2>
            <p className="text-slate-400 mb-8">
              Take the Cyber Risk Assessment to unlock your personalized security dashboard
              with radar charts and score tracking.
            </p>
            <Link to="/assessment" className="btn-primary inline-flex items-center gap-2">
              <Shield size={16} />
              Take Assessment
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const risk = getRiskLevel(result.totalScore);
  const radarData = Object.entries(result.categoryScores).map(([cat, score]) => ({
    category: cat,
    score,
    fullMark: 100,
  }));

  const sortedCategories = Object.entries(result.categoryScores).sort(([, a], [, b]) => a - b);
  const weakAreas = sortedCategories.filter(([, s]) => s < 70);
  const strongAreas = sortedCategories.filter(([, s]) => s >= 70);

  const tipsProgress = Math.round((completedTips / allTips.length) * 100);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-black mb-2">Security Dashboard</h1>
          <p className="text-slate-400 text-sm">
            Last assessed: {new Date(result.completedAt).toLocaleDateString("en-US", {
              weekday: "long", month: "long", day: "numeric", year: "numeric",
            })}
          </p>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "Risk Score",
              value: `${result.totalScore}`,
              sub: `${risk.label} RISK`,
              color: risk.color,
              icon: Shield,
            },
            {
              label: "Assessments Taken",
              value: `${history.length}`,
              sub: "total attempts",
              color: "#00d4ff",
              icon: Target,
            },
            {
              label: "Tips Completed",
              value: `${completedTips}`,
              sub: `of ${allTips.length} total`,
              color: "#10b981",
              icon: CheckCircle,
            },
            {
              label: "Weak Areas",
              value: `${weakAreas.length}`,
              sub: "need attention",
              color: weakAreas.length === 0 ? "#10b981" : "#f59e0b",
              icon: AlertTriangle,
            },
          ].map(({ label, value, sub, color, icon: Icon }) => (
            <div key={label} className="glass-card p-5">
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                >
                  <Icon size={16} style={{ color }} />
                </div>
              </div>
              <div className="text-2xl font-black font-mono" style={{ color }}>
                {value}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{label}</div>
              <div className="text-xs font-mono mt-1" style={{ color: `${color}80` }}>{sub}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Radar Chart */}
          <div className="lg:col-span-2 glass-card p-6">
            <h3 className="font-bold text-white mb-1">Security Profile Radar</h3>
            <p className="text-xs text-slate-500 mb-4">Your performance across all security categories</p>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(0,212,255,0.08)" />
                <PolarAngleAxis
                  dataKey="category"
                  tick={{ fill: "#64748b", fontSize: 12, fontFamily: "Inter" }}
                />
                <Radar
                  name="Your Score"
                  dataKey="score"
                  stroke="#00d4ff"
                  fill="rgba(0,212,255,0.12)"
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Score + Tips progress */}
          <div className="space-y-4">
            {/* Score display */}
            <div
              className="glass-card p-5 text-center"
              style={{
                background: `linear-gradient(135deg, ${risk.color}08, transparent)`,
                border: `1px solid ${risk.color}20`,
              }}
            >
              <div className="text-xs text-slate-500 mb-1 font-mono">OVERALL RISK SCORE</div>
              <div
                className="text-6xl font-black font-mono mb-2"
                style={{ color: risk.color, textShadow: `0 0 30px ${risk.color}50` }}
              >
                {result.totalScore}
              </div>
              <div
                className="text-xs font-mono font-bold tracking-widest px-3 py-1 rounded-full border inline-block"
                style={{ color: risk.color, borderColor: `${risk.color}40`, background: `${risk.color}10` }}
              >
                {risk.label} RISK
              </div>
            </div>

            {/* Tips progress */}
            <div className="glass-card p-5">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-bold">Tips Progress</h4>
                <span className="text-cyber-success text-sm font-mono font-bold">{tipsProgress}%</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${tipsProgress}%`,
                    background: tipsProgress === 100 ? "#10b981" : "linear-gradient(90deg, #00d4ff, #7c3aed)",
                  }}
                />
              </div>
              <p className="text-xs text-slate-500">{completedTips} of {allTips.length} tips completed</p>
              <Link to="/tips" className="mt-3 text-xs text-cyber-cyan hover:text-white flex items-center gap-1 transition-colors">
                View all tips <ArrowRight size={11} />
              </Link>
            </div>
          </div>
        </div>

        {/* History chart (if multiple attempts) */}
        {history.length >= 2 && (
          <div className="mb-6">
            <ScoreHistoryChart history={history} />
          </div>
        )}

        {/* Category breakdown */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Weak areas */}
          {weakAreas.length > 0 && (
            <div className="glass-card p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <AlertTriangle size={15} className="text-cyber-warning" />
                Areas to Improve
              </h3>
              <div className="space-y-3">
                {weakAreas.map(([cat, score], i) => (
                  <div key={cat} className="flex items-center gap-3">
                    <div
                      className="w-6 h-6 rounded flex items-center justify-center text-xs font-mono font-bold flex-shrink-0"
                      style={{ background: "rgba(245,158,11,0.15)", color: "#f59e0b" }}
                    >
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-white font-medium">{cat}</span>
                        <span className={`font-mono ${score < 40 ? "text-cyber-danger" : "text-cyber-warning"}`}>
                          {score}/100
                        </span>
                      </div>
                      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${score}%`, background: score < 40 ? "#ef4444" : "#f59e0b" }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/tips" className="mt-4 btn-secondary w-full flex items-center justify-center gap-2 text-sm py-2.5">
                View Protection Tips <ArrowRight size={14} />
              </Link>
            </div>
          )}

          {/* Strong areas */}
          {strongAreas.length > 0 && (
            <div className="glass-card p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <CheckCircle size={15} className="text-cyber-success" />
                Strong Areas
              </h3>
              <div className="space-y-3">
                {strongAreas.map(([cat, score]) => (
                  <div key={cat} className="flex items-center gap-3">
                    <CheckCircle size={16} className="text-cyber-success flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-white font-medium">{cat}</span>
                        <span className="font-mono text-cyber-success">{score}/100</span>
                      </div>
                      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${score}%`, background: "#10b981" }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Retake CTA */}
        <div
          className="rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ background: "rgba(0,212,255,0.05)", border: "1px solid rgba(0,212,255,0.15)" }}
        >
          <div>
            <h3 className="font-bold mb-1">Update Your Risk Score</h3>
            <p className="text-sm text-slate-400">Retake the assessment to track your security improvement over time.</p>
          </div>
          <Link to="/assessment" className="btn-primary flex items-center gap-2 flex-shrink-0">
            <Shield size={16} />
            Retake Assessment
          </Link>
        </div>
      </div>
    </div>
  );
}
