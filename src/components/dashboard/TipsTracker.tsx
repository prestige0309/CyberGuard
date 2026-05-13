import { useNavigate } from "react-router-dom";
import { CheckCircle, ArrowRight } from "lucide-react";
import { allTips } from "@/constants/tips";

export default function TipsTracker() {
  const navigate = useNavigate();

  const completedIds: string[] = (() => {
    try {
      return JSON.parse(localStorage.getItem("cyberguard_completed_tips") || "[]");
    } catch {
      return [];
    }
  })();

  const total = allTips.length;
  const completedCount = completedIds.length;
  const progressPct = Math.round((completedCount / total) * 100);

  const recentCompleted = allTips
    .filter(t => completedIds.includes(t.id))
    .slice(0, 3);

  return (
    <div className="rounded-2xl p-5 bg-white border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Tips Progress</h2>
        <button
          onClick={() => navigate("/tips")}
          className="text-xs text-blue-600 hover:text-blue-900 transition-colors font-medium flex items-center gap-1"
        >
          Continue <ArrowRight size={11} />
        </button>
      </div>

      {/* Progress */}
      <div className="mb-4">
        <div className="flex justify-between text-xs mb-2">
          <span className="text-slate-500 font-mono">{completedCount} / {total} completed</span>
          <span
            className="font-mono font-bold"
            style={{ color: progressPct >= 70 ? "#16a34a" : "rgb(30,58,138)" }}
          >
            {progressPct}%
          </span>
        </div>
        <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000"
            style={{
              width: `${progressPct}%`,
              background: progressPct >= 70
                ? "#16a34a"
                : "linear-gradient(90deg, rgb(30,58,138), rgb(126,34,206))",
            }}
          />
        </div>
      </div>

      {/* Recent completed */}
      {recentCompleted.length > 0 ? (
        <div className="space-y-2">
          <p className="text-xs text-slate-400 font-mono mb-2">RECENTLY COMPLETED</p>
          {recentCompleted.map(tip => (
            <div
              key={tip.id}
              className="flex items-start gap-2.5 p-2.5 rounded-lg bg-green-50 border border-green-200"
            >
              <CheckCircle size={14} className="text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-xs text-slate-600 leading-snug">{tip.title}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-4">
          <div className="text-2xl mb-2">🛡️</div>
          <p className="text-xs text-slate-400">No tips completed yet.</p>
          <button
            onClick={() => navigate("/tips")}
            className="text-xs text-blue-600 mt-1 hover:text-blue-900 transition-colors"
          >
            Start your checklist →
          </button>
        </div>
      )}
    </div>
  );
}
