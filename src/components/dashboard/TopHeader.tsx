import { useState } from "react";
import { Bell, Search, ChevronDown, User, Settings, LogOut, Menu } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { sampleThreats } from "@/data/sampleThreats";

interface TopHeaderProps {
  title: string;
  onMenuClick: () => void;
}

export default function TopHeader({ title, onMenuClick }: TopHeaderProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const initials = user?.fullName
    ? user.fullName.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  const alerts = sampleThreats.filter(t => t.status === "active");

  return (
    <header
      className="sticky top-0 z-30 flex items-center gap-4 px-4 sm:px-6 h-16 bg-white/95 border-b border-gray-200"
      style={{ backdropFilter: "blur(20px)" }}
    >
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="hidden md:flex lg:hidden w-9 h-9 items-center justify-center rounded-lg text-slate-500 hover:text-blue-900 hover:bg-blue-50 transition-colors"
      >
        <Menu size={18} />
      </button>

      {/* Page title */}
      <h1 className="text-base font-bold text-slate-800 hidden sm:block">{title}</h1>

      {/* Search */}
      <div className="flex-1 max-w-sm ml-auto sm:ml-4">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search threats, tips, docs..."
            className="w-full pl-9 pr-4 py-2 rounded-xl text-sm text-slate-700 placeholder-slate-400 outline-none transition-all duration-300 bg-gray-50 border border-gray-200"
            onFocus={e => {
              e.currentTarget.style.borderColor = "rgba(30,58,138,0.4)";
              e.currentTarget.style.boxShadow = "0 0 0 3px rgba(30,58,138,0.08)";
            }}
            onBlur={e => {
              e.currentTarget.style.borderColor = "rgb(229,231,235)";
              e.currentTarget.style.boxShadow = "none";
            }}
          />
        </div>
      </div>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
          className="relative w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 hover:text-blue-900 hover:bg-blue-50 transition-colors"
        >
          <Bell size={18} />
          {alerts.length > 0 && (
            <span
              className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-xs font-mono font-bold flex items-center justify-center bg-red-500 text-white"
              style={{ fontSize: "9px" }}
            >
              {alerts.length}
            </span>
          )}
        </button>

        {notifOpen && (
          <div
            className="absolute right-0 top-12 w-80 rounded-xl overflow-hidden shadow-xl z-50 bg-white border border-gray-200"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <span className="text-sm font-semibold text-slate-800">Threat Alerts</span>
              <span className="text-xs text-red-500 font-mono">{alerts.length} active</span>
            </div>
            {alerts.map(alert => (
              <div
                key={alert.id}
                className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0"
              >
                <span className="text-lg flex-shrink-0">{alert.icon}</span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-800 truncate">{alert.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5 line-clamp-2">{alert.description}</div>
                </div>
                <span
                  className={`text-xs font-mono font-bold px-1.5 py-0.5 rounded flex-shrink-0 ${
                    alert.severity === "Critical"
                      ? "bg-red-100 text-red-600 border border-red-200"
                      : "bg-amber-100 text-amber-600 border border-amber-200"
                  }`}
                >
                  {alert.severity[0]}
                </span>
              </div>
            ))}
            <div className="px-4 py-2.5">
              <button
                onClick={() => navigate("/threats")}
                className="text-xs text-blue-600 hover:text-blue-900 transition-colors font-medium"
              >
                View all threats →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Profile */}
      <div className="relative">
        <button
          onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
          className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-gray-100 transition-colors"
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 text-white"
            style={{ background: user?.avatarColor || "rgb(30,58,138)" }}
          >
            {initials}
          </div>
          <span className="text-sm text-slate-700 hidden md:block font-medium">{user?.fullName?.split(" ")[0]}</span>
          <ChevronDown size={14} className="text-slate-400 hidden md:block" />
        </button>

        {profileOpen && (
          <div
            className="absolute right-0 top-12 w-52 rounded-xl overflow-hidden shadow-xl z-50 bg-white border border-gray-200"
          >
            <div className="px-4 py-3 border-b border-gray-100">
              <div className="text-sm font-semibold text-slate-800">{user?.fullName}</div>
              <div className="text-xs text-slate-400 truncate">{user?.email}</div>
            </div>
            {[
              { icon: User, label: "View Profile", action: () => navigate("/dashboard/profile") },
              { icon: Settings, label: "Settings", action: () => navigate("/dashboard/profile") },
              { icon: LogOut, label: "Logout", action: logout, danger: true },
            ].map(({ icon: Icon, label, action, danger }) => (
              <button
                key={label}
                onClick={() => { action(); setProfileOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-gray-50 ${danger ? "text-red-500 hover:text-red-600" : "text-slate-600 hover:text-blue-900"}`}
              >
                <Icon size={14} />
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
