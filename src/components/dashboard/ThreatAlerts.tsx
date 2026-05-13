import { useNavigate } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { sampleThreats } from "@/data/sampleThreats";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function ThreatAlerts() {
  const navigate = useNavigate();

  return (
    <div className="rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Recent Threat Alerts</h2>
        <button
          onClick={() => navigate("/threats")}
          className="text-xs text-blue-600 hover:text-blue-900 transition-colors font-medium flex items-center gap-1"
        >
          View All <ExternalLink size={11} />
        </button>
      </div>

      <div className="divide-y divide-gray-100">
        {sampleThreats.map(threat => {
          const severityStyle = {
            Critical: { bg: "bg-red-50", color: "text-red-600", border: "border-red-200" },
            High: { bg: "bg-amber-50", color: "text-amber-600", border: "border-amber-200" },
            Medium: { bg: "bg-yellow-50", color: "text-yellow-600", border: "border-yellow-200" },
          }[threat.severity];

          return (
            <div
              key={threat.id}
              className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors"
            >
              <span className="text-xl flex-shrink-0">{threat.icon}</span>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-sm font-semibold text-slate-800 truncate">{threat.name}</span>
                  {threat.status === "active" && (
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0 animate-pulse" />
                  )}
                </div>
                <p className="text-xs text-slate-500 truncate">{threat.description}</p>
              </div>

              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="text-xs text-slate-400 hidden sm:block">{formatDate(threat.date)}</span>
                <span
                  className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${severityStyle.bg} ${severityStyle.color} ${severityStyle.border}`}
                >
                  {threat.severity}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
