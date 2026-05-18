import { useEffect, useState, type ComponentType } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { RotateCcw, Home, ExternalLink, BookOpen, Video, FileCheck, Wrench, ChevronRight, AlertTriangle, CheckCircle2, Info } from "lucide-react";
import {
  getSubmissionById,
  getLatestSubmission,
  getRecommendations,
  DOMAINS,
  RISK_META,
  type AssessmentResult,
  type DomainKey,
} from "@/constants/assessmentData";

// ── Helpers ───────────────────────────────────────────────────────────────────
function domainColor(score: number) {
  if (score >= 75) return "#16a34a";
  if (score >= 50) return "#d97706";
  if (score >= 25) return "#ea580c";
  return "#dc2626";
}

function domainLabel(score: number) {
  if (score >= 75) return { text: "Good", color: "text-green-600", bg: "bg-green-50", border: "border-green-200" };
  if (score >= 50) return { text: "Fair", color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200" };
  if (score >= 25) return { text: "Weak", color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-200" };
  return { text: "Critical", color: "text-red-600", bg: "bg-red-50", border: "border-red-200" };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const RESOURCE_TYPE_ICON: Record<string, ComponentType<any>> = {
  article: BookOpen,
  video: Video,
  checklist: FileCheck,
  tool: Wrench,
};

// ── Score Gauge SVG ───────────────────────────────────────────────────────────
function ScoreGauge({ score, riskLevel }: { score: number; riskLevel: string }) {
  const risk = RISK_META[riskLevel];
  const radius = 80;
  const circumference = Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <svg width="220" height="140" viewBox="0 0 220 140">
        <path
          d="M 20 120 A 90 90 0 0 1 200 120"
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M 20 120 A 90 90 0 0 1 200 120"
          fill="none"
          stroke={risk.color}
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.5s ease-out" }}
        />
        <text x="110" y="105" textAnchor="middle" fill="#1e293b" fontSize="38" fontWeight="700" fontFamily="monospace">
          {score}
        </text>
        <text x="110" y="125" textAnchor="middle" fill="#94a3b8" fontSize="11">
          out of 100
        </text>
      </svg>
      <div
        className={`mt-1 px-5 py-1.5 rounded-full text-sm font-bold tracking-wider border ${risk.bg} ${risk.border} ${risk.textColor}`}
      >
        {risk.label.toUpperCase()}
      </div>
    </div>
  );
}

// ── Custom tooltip for bar chart ──────────────────────────────────────────────
function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ value: number; payload: { label: string } }> }) {
  if (active && payload && payload.length) {
    const score = payload[0].value;
    const lbl = domainLabel(score);
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg px-4 py-3 text-sm">
        <div className="font-semibold text-slate-700 mb-1">{payload[0].payload.label}</div>
        <div className="flex items-center gap-2">
          <span className="font-mono font-bold text-slate-800">{score}/100</span>
          <span className={`text-xs px-2 py-0.5 rounded border font-medium ${lbl.bg} ${lbl.border} ${lbl.color}`}>{lbl.text}</span>
        </div>
      </div>
    );
  }
  return null;
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function AssessmentResultsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const sub = id ? getSubmissionById(id) : getLatestSubmission();
    if (sub) {
      setResult(sub);
    } else {
      setNotFound(true);
    }
  }, [id]);

  if (notFound) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-20 pb-16 px-4">
        <div className="glass-card p-10 max-w-md w-full text-center">
          <AlertTriangle size={48} className="text-amber-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-800 mb-2">Result Not Found</h2>
          <p className="text-slate-500 mb-6 text-sm">
            We could not find this assessment result. It may have been cleared from your browser.
          </p>
          <Link to="/assessment" className="btn-primary inline-flex items-center gap-2">
            Take a New Assessment
          </Link>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-2 border-blue-200 border-t-blue-900 rounded-full animate-spin" />
          <span className="text-sm text-slate-500">Loading results…</span>
        </div>
      </div>
    );
  }

  const risk = RISK_META[result.riskLevel];
  const recs = getRecommendations(result.weakestDomains);

  const chartData = DOMAINS.map(d => ({
    key: d.key,
    label: d.label,
    shortLabel: d.label.split(" ")[0],
    score: result.domainScores[d.key as DomainKey],
    icon: d.icon,
  }));

  const completedAt = new Date(result.createdAt).toLocaleString("en-GB", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-16 px-4">
      <div className="max-w-5xl mx-auto">

        {/* ── Page header ────────────────────────────────────────────────── */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 text-xs font-mono text-slate-500 mb-4">
            <CheckCircle2 size={13} className="text-green-500" />
            Assessment completed · {completedAt}
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-800 mb-2">
            Your Cybersecurity Risk Report
          </h1>
          <p className="text-slate-500 max-w-lg mx-auto">
            Based on your responses across 4 domains, here is your personalised security profile
            and recommended actions.
          </p>
        </div>

        {/* ── Risk notice banner ──────────────────────────────────────────── */}
        <div
          className={`rounded-xl p-4 mb-8 border flex items-start gap-3 ${risk.bg} ${risk.border}`}
        >
          <Info size={18} className={`${risk.textColor} flex-shrink-0 mt-0.5`} />
          <div>
            <span className={`font-bold ${risk.textColor}`}>{risk.label}: </span>
            <span className="text-slate-600 text-sm">{risk.description}</span>
          </div>
        </div>

        {/* ── Top grid: Score + Domain bars ──────────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">

          {/* Overall score card */}
          <div className="glass-card p-6 sm:p-8 flex flex-col items-center">
            <h2 className="text-lg font-bold text-slate-800 mb-1">Overall Risk Score</h2>
            <p className="text-xs text-slate-400 font-mono mb-5">Weighted across all 4 domains</p>
            <ScoreGauge score={result.overallScore} riskLevel={result.riskLevel} />

            {/* Domain weight note */}
            <div className="mt-6 w-full border-t border-gray-100 pt-4">
              <div className="text-xs text-slate-400 font-mono mb-3 text-center">DOMAIN WEIGHTS</div>
              <div className="grid grid-cols-2 gap-2">
                {DOMAINS.map(d => (
                  <div key={d.key} className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{d.icon}</span>
                    <span>{d.label.split(" ")[0]}</span>
                    <span className="ml-auto font-mono font-bold text-slate-700">{Math.round(d.weight * 100)}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Domain breakdown bar chart */}
          <div className="glass-card p-6 sm:p-8">
            <h2 className="text-lg font-bold text-slate-800 mb-1">Domain Breakdown</h2>
            <p className="text-xs text-slate-400 font-mono mb-5">Score per security domain (0–100)</p>

            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={chartData} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                <XAxis
                  dataKey="shortLabel"
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: "#94a3b8", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(30,58,138,0.04)" }} />
                <Bar dataKey="score" radius={[6, 6, 0, 0]} maxBarSize={52}>
                  {chartData.map((entry) => (
                    <Cell key={entry.key} fill={domainColor(entry.score)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>

            {/* Score legend */}
            <div className="flex flex-wrap gap-2 mt-4 justify-center">
              {[["#16a34a", "Good (75–100)"], ["#d97706", "Fair (50–74)"], ["#ea580c", "Weak (25–49)"], ["#dc2626", "Critical (0–24)"]].map(([color, label]) => (
                <div key={label} className="flex items-center gap-1 text-xs text-slate-500">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Domain progress bars ────────────────────────────────────────── */}
        <div className="glass-card p-6 sm:p-8 mb-6">
          <h2 className="text-lg font-bold text-slate-800 mb-5">Domain Score Details</h2>
          <div className="space-y-5">
            {DOMAINS.map(d => {
              const score = result.domainScores[d.key as DomainKey];
              const lbl = domainLabel(score);
              const isWeak = result.weakestDomains.indexOf(d.key as DomainKey) < 2;
              return (
                <div key={d.key}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{d.icon}</span>
                      <span className="font-semibold text-slate-700 text-sm">{d.label}</span>
                      {isWeak && score < 75 && (
                        <span className="text-xs font-mono px-1.5 py-0.5 rounded bg-red-50 border border-red-200 text-red-600">
                          needs work
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded border ${lbl.bg} ${lbl.border} ${lbl.color}`}>
                        {lbl.text}
                      </span>
                      <span className="font-mono font-bold text-slate-800 text-sm w-12 text-right">
                        {score}/100
                      </span>
                    </div>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${score}%`,
                        background: domainColor(score),
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-slate-400 mt-1 font-mono">
                    <span>Weight: {Math.round(d.weight * 100)}% of total score</span>
                    <span>{score}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Personalised Tips ───────────────────────────────────────────── */}
        <div className="glass-card p-6 sm:p-8 mb-6">
          <div className="flex items-start gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center flex-shrink-0">
              <AlertTriangle size={18} className="text-red-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800">3 Personalised Action Tips</h2>
              <p className="text-xs text-slate-400 mt-0.5">{recs.reason}</p>
            </div>
          </div>

          <div className="space-y-4">
            {recs.tips.map((tip, i) => {
              const domainMeta = DOMAINS.find(d => d.key === tip.domain)!;
              return (
                <div
                  key={tip.id}
                  className="flex gap-4 p-4 rounded-xl border"
                  style={{ background: domainMeta.bgColor, borderColor: domainMeta.borderColor }}
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 text-white"
                    style={{ background: domainMeta.color }}
                  >
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800 mb-1">{tip.tip}</p>
                    <div className="flex items-start gap-1.5 text-xs text-slate-500">
                      <ChevronRight size={12} className="mt-0.5 flex-shrink-0" style={{ color: domainMeta.color }} />
                      <span><span className="font-medium">Why this matters: </span>{tip.why}</span>
                    </div>
                    <div className="mt-2">
                      <span
                        className="text-xs font-mono px-2 py-0.5 rounded border"
                        style={{ background: domainMeta.bgColor, borderColor: domainMeta.borderColor, color: domainMeta.color }}
                      >
                        {domainMeta.icon} {domainMeta.label}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Free Learning Resources ─────────────────────────────────────── */}
        <div className="glass-card p-6 sm:p-8 mb-8">
          <div className="flex items-start gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center flex-shrink-0">
              <BookOpen size={18} className="text-blue-700" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800">3 Free Learning Resources</h2>
              <p className="text-xs text-slate-400 mt-0.5">{recs.reason}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {recs.resources.map((resource) => {
              const domainMeta = DOMAINS.find(d => d.key === resource.domain)!;
              const TypeIcon = RESOURCE_TYPE_ICON[resource.type] ?? BookOpen;
              return (
                <a
                  key={resource.id}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col p-5 rounded-xl border-2 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
                  style={{
                    borderColor: domainMeta.borderColor,
                    background: domainMeta.bgColor,
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center"
                      style={{ background: domainMeta.color + "20", border: `1px solid ${domainMeta.borderColor}` }}
                    >
                      <TypeIcon size={16} style={{ color: domainMeta.color }} />
                    </div>
                    <ExternalLink
                      size={13}
                      className="text-slate-400 group-hover:text-slate-600 transition-colors"
                    />
                  </div>
                  <h3 className="font-semibold text-slate-800 text-sm mb-2 leading-snug group-hover:underline">
                    {resource.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-3 flex-1">
                    {resource.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    <span
                      className="text-xs font-mono px-2 py-0.5 rounded"
                      style={{ background: domainMeta.color + "15", color: domainMeta.color }}
                    >
                      {resource.type}
                    </span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-500">
                      {resource.difficulty}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* ── Actions ─────────────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/"
            className="btn-secondary flex items-center justify-center gap-2 py-3 flex-1"
          >
            <Home size={16} />
            Back to Home
          </Link>
          <Link
            to="/assessment"
            className="btn-primary flex items-center justify-center gap-2 py-3 flex-1"
          >
            <RotateCcw size={16} />
            Retake Assessment
          </Link>
        </div>

        {/* ── Disclaimer ──────────────────────────────────────────────────── */}
        <div className="mt-8 p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-400 text-center">
          <strong className="text-slate-500">Disclaimer:</strong> This assessment is for educational and awareness purposes only.
          It does not perform real-time threat detection, scan your devices, or constitute professional cybersecurity advice.
          Results are based on self-reported responses.
        </div>
      </div>
    </div>
  );
}
