import { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard, Shield, Bell, CheckSquare, Settings, LogOut,
  ChevronLeft, ChevronRight, User, X
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { sampleThreats } from "@/data/sampleThreats";

const navItems = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/dashboard/profile", icon: User, label: "My Profile" },
  { to: "/threats", icon: Shield, label: "Threat Library" },
  { to: "/tips", icon: CheckSquare, label: "Protection Tips" },
  { to: "/assessment", icon: Settings, label: "Risk Assessment" },
];

interface SidebarProps {
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

export default function Sidebar({ isMobileOpen, onMobileClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const sidebarRef = useRef<HTMLDivElement>(null);

  const activeAlerts = sampleThreats.filter(t => t.status === "active").length;

  const initials = user?.fullName
    ? user.fullName.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (isMobileOpen && sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        onMobileClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobileOpen, onMobileClose]);

  useEffect(() => {
    onMobileClose();
  }, [location.pathname]);

  const sidebarContent = (
    <div
      ref={sidebarRef}
      className="flex flex-col h-full transition-all duration-300"
      style={{
        width: collapsed ? "72px" : "240px",
        background: "rgb(255,255,255)",
        borderRight: "1px solid rgb(229,231,235)",
      }}
    >
      {/* Logo */}
      <div
        className="flex items-center gap-3 px-4 py-5 border-b border-gray-200"
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 bg-blue-100 border border-blue-200"
        >
          <Shield size={18} className="text-blue-900" />
        </div>
        {!collapsed && (
          <span className="font-mono text-sm font-bold text-slate-800 tracking-wider truncate">
            CYBERGUARD
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex ml-auto w-6 h-6 items-center justify-center rounded-md text-slate-400 hover:text-blue-900 hover:bg-blue-50 transition-colors"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* User info */}
      <div
        className="flex items-center gap-3 px-3 py-4 mx-3 my-3 rounded-xl bg-blue-50 border border-blue-100"
      >
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 text-white"
          style={{ background: user?.avatarColor || "rgb(30,58,138)" }}
        >
          {initials}
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <div className="text-sm font-semibold text-slate-800 truncate">{user?.fullName}</div>
            <div className="text-xs text-slate-400 truncate">{user?.email}</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto py-2">
        {navItems.map(({ to, icon: Icon, label }) => {
          const isActive = to === "/dashboard"
            ? location.pathname === "/dashboard"
            : location.pathname.startsWith(to);

          return (
            <NavLink
              key={to}
              to={to}
              className="relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group"
              style={{
                background: isActive ? "rgb(239,246,255)" : "transparent",
                borderLeft: isActive ? "3px solid rgb(30,58,138)" : "3px solid transparent",
                color: isActive ? "rgb(30,58,138)" : "#64748b",
              }}
              title={collapsed ? label : undefined}
            >
              <Icon
                size={18}
                className="flex-shrink-0 transition-colors"
                style={{ color: isActive ? "rgb(30,58,138)" : undefined }}
              />
              {!collapsed && (
                <span className="text-sm font-medium truncate group-hover:text-blue-900 transition-colors">
                  {label}
                </span>
              )}
              {label === "Threat Library" && activeAlerts > 0 && !collapsed && (
                <span className="ml-auto text-xs font-mono font-bold px-1.5 py-0.5 rounded-full bg-red-100 text-red-600 border border-red-200">
                  {activeAlerts}
                </span>
              )}
              {label === "Threat Library" && activeAlerts > 0 && collapsed && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-5 border-t border-gray-100 pt-3">
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200 group"
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut size={18} className="flex-shrink-0" />
          {!collapsed && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:block h-screen sticky top-0 flex-shrink-0">
        {sidebarContent}
      </div>

      {/* Mobile overlay + drawer */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={onMobileClose}
          />
          <div className="relative z-10 h-full" style={{ width: "240px" }}>
            {sidebarContent}
          </div>
          <button
            onClick={onMobileClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-gray-200 text-slate-600 shadow-sm"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </>
  );
}
