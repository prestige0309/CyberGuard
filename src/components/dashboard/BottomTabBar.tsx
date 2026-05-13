import { useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Shield, AlertTriangle, CheckSquare, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { sampleThreats } from "@/data/sampleThreats";

const tabs = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Home", exact: true },
  { to: "/quiz",      icon: Shield,          label: "Risk",    exact: false },
  { to: "/threats",   icon: AlertTriangle,   label: "Threats", exact: false },
  { to: "/tips",      icon: CheckSquare,     label: "Tips",    exact: false },
  { to: "/dashboard/profile", icon: User,    label: "Profile", exact: false },
];

export default function BottomTabBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) return null;

  const activeAlerts = sampleThreats.filter(t => t.status === "active").length;

  const isActive = (tab: typeof tabs[number]) => {
    if (tab.exact) return location.pathname === tab.to;
    return location.pathname.startsWith(tab.to);
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white border-t border-gray-200"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Mobile navigation"
    >
      <div className="flex items-stretch h-[60px]">
        {tabs.map((tab) => {
          const active = isActive(tab);
          const Icon = tab.icon;
          const showBadge = tab.label === "Threats" && activeAlerts > 0;

          return (
            <button
              key={tab.to}
              onClick={() => navigate(tab.to)}
              aria-label={tab.label}
              aria-current={active ? "page" : undefined}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 relative transition-all duration-200 group"
              style={{ minHeight: 44 }}
            >
              {/* Active indicator bar */}
              <span
                className="absolute top-0 left-1/2 -translate-x-1/2 rounded-b-full transition-all duration-300"
                style={{
                  width: active ? 32 : 0,
                  height: 2,
                  background: "rgb(30,58,138)",
                }}
              />

              {/* Icon container */}
              <span
                className="relative flex items-center justify-center w-10 h-7 rounded-xl transition-all duration-200"
                style={{
                  background: active ? "rgb(239,246,255)" : "transparent",
                }}
              >
                <Icon
                  size={18}
                  style={{
                    color: active ? "rgb(30,58,138)" : "#94a3b8",
                    transition: "color 0.2s",
                  }}
                />
                {/* Badge */}
                {showBadge && (
                  <span
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-white font-mono font-bold bg-red-500"
                    style={{ fontSize: "9px" }}
                  >
                    {activeAlerts}
                  </span>
                )}
              </span>

              {/* Label */}
              <span
                className="text-[10px] font-semibold tracking-wide leading-none transition-all duration-200"
                style={{ color: active ? "rgb(30,58,138)" : "#94a3b8" }}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
