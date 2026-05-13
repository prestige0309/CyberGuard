import { useState, useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "@/components/dashboard/Sidebar";
import TopHeader from "@/components/dashboard/TopHeader";
import BottomTabBar from "@/components/dashboard/BottomTabBar";
import { ArrowUp } from "lucide-react";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Dashboard Overview",
  "/dashboard/profile": "My Profile",
};

export default function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();
  const mainRef = useRef<HTMLDivElement>(null);

  const title = PAGE_TITLES[location.pathname] || "Dashboard";

  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    const handleScroll = () => setShowScrollTop(el.scrollTop > 300);
    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  // Reset scroll position on route change
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [location.pathname]);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#f9fafb" }}>
      {/* Desktop sidebar — hidden on mobile, shown on lg+ */}
      <Sidebar
        isMobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* Main content area */}
      <div ref={mainRef} className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopHeader title={title} onMenuClick={() => setMobileOpen(true)} />

        {/* Extra bottom padding on mobile for the tab bar */}
        <main className="flex-1 p-4 sm:p-6 pb-20 lg:pb-6">
          <Outlet />
        </main>
      </div>

      {/* Mobile bottom tab bar — only shown below lg breakpoint */}
      <BottomTabBar />

      {/* Scroll to top — offset above tab bar on mobile */}
      {showScrollTop && (
        <button
          onClick={() => mainRef.current?.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-40 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg bg-white border border-gray-200"
          style={{
            boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
          }}
          aria-label="Scroll to top"
        >
          <ArrowUp size={16} className="text-blue-900" />
        </button>
      )}
    </div>
  );
}
