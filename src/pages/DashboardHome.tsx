import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import StatsCards from "@/components/dashboard/StatsCards";
import RiskGauge from "@/components/dashboard/RiskGauge";
import ThreatAlerts from "@/components/dashboard/ThreatAlerts";
import TipsTracker from "@/components/dashboard/TipsTracker";
import ActivityTimeline from "@/components/dashboard/ActivityTimeline";

export default function DashboardHome() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-28 rounded-2xl bg-gray-200" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => <div key={i} className="h-28 rounded-2xl bg-gray-200" />)}
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="h-80 rounded-2xl bg-gray-200" />
          <div className="h-80 rounded-2xl bg-gray-200" />
        </div>
      </div>
    );
  }

  const firstName = user?.fullName?.split(" ")[0] || "there";

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Welcome Banner */}
      <div
        className="rounded-2xl p-6 relative overflow-hidden bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200"
      >
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-black text-slate-800 mb-1">
              Welcome back, {firstName} 👋
            </h1>
            <p className="text-sm text-slate-500">
              Here's your cybersecurity status for today
            </p>
            <p className="text-xs text-slate-400 mt-1 font-mono">
              {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
              {user?.lastLogin && ` · Last login: ${new Date(user.lastLogin).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}`}
            </p>
          </div>
          <button
            onClick={() => navigate("/assessment")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 flex-shrink-0 btn-primary"
          >
            Retake Risk Assessment
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Stats */}
      <StatsCards />

      {/* Risk Gauge + Radar */}
      <RiskGauge />

      {/* Bottom grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ThreatAlerts />
        </div>
        <div className="space-y-6">
          <TipsTracker />
        </div>
      </div>

      {/* Activity Timeline */}
      <ActivityTimeline />
    </div>
  );
}
