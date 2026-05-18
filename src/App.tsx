import { BrowserRouter, Routes, Route, useLocation, Navigate, Outlet } from "react-router-dom";
import { useEffect, useState, type ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import QuickTipWidget from "@/components/features/QuickTipWidget";
import WelcomeAnimation from "@/components/features/WelcomeAnimation";
import HomePage from "@/pages/HomePage";
import QuizPage from "@/pages/QuizPage";
import ThreatLibraryPage from "@/pages/ThreatLibraryPage";
import TipsPage from "@/pages/TipsPage";
import NewsPage from "@/pages/NewsPage";
import AuthPage from "@/pages/AuthPage";
import DashboardLayout from "@/pages/DashboardLayout";
import DashboardHome from "@/pages/DashboardHome";
import ProfilePage from "@/pages/ProfilePage";
import NotFound from "@/pages/NotFound";
import PasswordCheckerPage from "@/pages/PasswordCheckerPage";
import AssessmentPage from "@/pages/AssessmentPage";
import AssessmentResultsPage from "@/pages/AssessmentResultsPage";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider, useAuth } from "@/context/AuthContext";

// ── Protected route wrapper ──────────────────────────────────────────────────
function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#060c1a" }}>
        <div className="flex flex-col items-center gap-4">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.3)" }}
          >
            <div className="w-6 h-6 border-2 border-slate-700 border-t-cyber-cyan rounded-full animate-spin" />
          </div>
          <span className="text-xs font-mono text-slate-500">Verifying session...</span>
        </div>
      </div>
    );
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/auth" replace />;
}

// ── Protected public layout (Navbar + Footer, but route is guarded) ──────────
// Used for pages like Quiz, Threats, Password Checker that live in the
// public shell (with Navbar/Footer) but require login to access.
function ProtectedPublicRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-8 h-8 border-2 border-blue-200 border-t-blue-900 rounded-full animate-spin" />
      </div>
    );
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/auth" replace />;
}

// ── Auth-redirect wrapper (already logged in → dashboard) ────────────────────
function AuthGuard({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return null;
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

// ── Public layout (Navbar + Footer) ─────────────────────────────────────────
function PublicLayout() {
  const location = useLocation();
  const [showWelcome, setShowWelcome] = useState(() => !localStorage.getItem("cyberguard_visited"));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const handleWelcomeDone = () => {
    localStorage.setItem("cyberguard_visited", "true");
    setShowWelcome(false);
  };

  return (
    <div className="min-h-screen bg-cyber-bg text-white flex flex-col">
      {showWelcome && <WelcomeAnimation onComplete={handleWelcomeDone} />}
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <QuickTipWidget />
    </div>
  );
}

// ── Main app routes ──────────────────────────────────────────────────────────
function AppRoutes() {
  return (
    <Routes>
      {/* Auth page — redirects to dashboard if already logged in */}
      <Route
        path="/auth"
        element={
          <AuthGuard>
            <AuthPage />
          </AuthGuard>
        }
      />

      {/* Protected dashboard (no public Navbar/Footer) */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Route>

      {/* Public shell routes (Navbar + Footer visible to everyone) */}
      <Route element={<PublicLayout />}>
        {/* Always-public pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/assessment" element={<AssessmentPage />} />
        <Route path="/assessment/results/:id" element={<AssessmentResultsPage />} />
        <Route path="/assessment/results" element={<AssessmentResultsPage />} />
        <Route path="/tips" element={<TipsPage />} />
        <Route path="/news" element={<NewsPage />} />

        {/* Protected pages inside the public shell — redirect to /auth if not logged in */}
        <Route element={<ProtectedPublicRoute />}>
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/threats" element={<ThreatLibraryPage />} />
          <Route path="/tools/password-checker" element={<PasswordCheckerPage />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <Toaster position="top-right" theme="dark" richColors />
      </AuthProvider>
    </BrowserRouter>
  );
}
