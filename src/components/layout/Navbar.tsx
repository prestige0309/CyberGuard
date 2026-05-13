import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Shield, Menu, X, ChevronRight, LayoutDashboard, Lock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

// Public: always visible
const publicNavLinks = [
  { href: "/", label: "Home" },
  { href: "/tips", label: "Protection Tips" },
  { href: "/news", label: "Cyber News" },
];

// Protected: only visible when logged in
const protectedNavLinks = [
  { href: "/quiz", label: "Risk Assessment" },
  { href: "/threats", label: "Threat Library" },
  { href: "/tools/password-checker", label: "Password Tools" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const visibleLinks = isAuthenticated
    ? [...publicNavLinks, ...protectedNavLinks]
    : publicNavLinks;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.95)",
          backdropFilter: "blur(20px)",
          borderBottom: scrolled ? "1px solid rgb(229,231,235)" : "1px solid rgba(229,231,235,0.8)",
          boxShadow: scrolled ? "0 2px 16px rgba(0,0,0,0.06)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="relative">
                <Shield
                  size={28}
                  className="text-blue-900 transition-all duration-300"
                />
              </div>
              <div>
                <span className="text-lg font-bold text-slate-800">
                  Cyber<span className="text-blue-900">Guard</span>
                </span>
                <div className="text-xs text-slate-400 font-mono leading-none hidden sm:block">
                  v2.4.1
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {visibleLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`nav-link px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    location.pathname === link.href
                      ? "text-blue-900 bg-blue-50"
                      : "text-slate-600 hover:text-blue-900 hover:bg-blue-50/60"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Locked items hint when logged out */}
              {!isAuthenticated && (
                <div className="flex items-center gap-1 ml-1 px-3 py-2 rounded-md text-xs text-slate-400 border border-dashed border-slate-200 cursor-default select-none">
                  <Lock size={11} />
                  <span>Sign in for more</span>
                </div>
              )}
            </div>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="hidden sm:flex items-center gap-1.5 btn-primary text-sm px-4 py-2"
                >
                  <LayoutDashboard size={14} />
                  Dashboard
                </Link>
              ) : (
                <Link
                  to="/auth"
                  className="hidden sm:flex items-center gap-1.5 btn-primary text-sm px-4 py-2"
                >
                  <Shield size={14} />
                  Sign In
                </Link>
              )}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 rounded-md text-slate-500 hover:text-blue-900 hover:bg-blue-50 transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 z-50 lg:hidden transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{
          background: "rgba(255,255,255,0.99)",
          backdropFilter: "blur(30px)",
          borderLeft: "1px solid rgb(229,231,235)",
          boxShadow: "-4px 0 24px rgba(0,0,0,0.08)",
        }}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Shield size={22} className="text-blue-900" />
            <span className="font-bold text-slate-800">CyberGuard</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-md text-slate-400 hover:text-slate-700 transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-4 space-y-1">
          {visibleLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 group ${
                location.pathname === link.href
                  ? "bg-blue-50 text-blue-900 border border-blue-200"
                  : "text-slate-600 hover:text-blue-900 hover:bg-blue-50/60"
              }`}
            >
              <span className="font-medium">{link.label}</span>
              <ChevronRight size={16} className="text-slate-400 group-hover:text-blue-600 transition-colors" />
            </Link>
          ))}

          {/* Locked features hint in mobile drawer */}
          {!isAuthenticated && (
            <div className="mt-3 px-4 py-3 rounded-lg border border-dashed border-slate-200 bg-slate-50">
              <div className="flex items-center gap-2 text-slate-400 text-xs">
                <Lock size={12} />
                <span className="font-medium">Sign in to unlock</span>
              </div>
              <div className="mt-1.5 space-y-1 text-xs text-slate-400 pl-5">
                {protectedNavLinks.map((link) => (
                  <div key={link.href}>{link.label}</div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4">
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn-primary w-full flex items-center justify-center gap-2">
                <LayoutDashboard size={16} />
                Go to Dashboard
              </Link>
            ) : (
              <Link to="/auth" className="btn-primary w-full flex items-center justify-center gap-2">
                <Shield size={16} />
                Sign In / Register
              </Link>
            )}
          </div>
        </div>
        <div className="absolute bottom-8 left-4 right-4">
          <div className="text-center text-xs text-slate-400 font-mono">
            Protecting your digital life since 2020
          </div>
        </div>
      </div>
    </>
  );
}
