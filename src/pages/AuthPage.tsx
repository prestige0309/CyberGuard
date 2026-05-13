import { useState, useEffect } from "react";
import { Shield, Zap, Bell, CheckSquare } from "lucide-react";
import LoginForm from "@/components/auth/LoginForm";
import SignupForm from "@/components/auth/SignupForm";
import SocialAuthButtons from "@/components/auth/SocialAuthButtons";

const features = [
  { icon: Zap, label: "Real-Time Risk Scoring", desc: "Live assessment of your cyber posture" },
  { icon: Bell, label: "Personalized Threat Alerts", desc: "Get notified of risks targeting you" },
  { icon: CheckSquare, label: "50+ Protection Tips", desc: "Step-by-step security improvements" },
];

function FloatingNode({ style }: { style: React.CSSProperties }) {
  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={{
        background: "rgba(30,58,138,0.06)",
        border: "1px solid rgba(30,58,138,0.1)",
        animation: `particleFloat ${6 + Math.random() * 8}s ease-in-out infinite alternate`,
        ...style,
      }}
    />
  );
}

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTimeout(() => setMounted(true), 50);
  }, []);

  const handleToggle = () => {
    setMounted(false);
    setTimeout(() => {
      setMode(m => m === "login" ? "signup" : "login");
      setTimeout(() => setMounted(true), 50);
    }, 200);
  };

  return (
    <div
      className="min-h-screen flex overflow-hidden"
      style={{ background: "#f9fafb" }}
    >
      {/* Left branding panel */}
      <div
        className="hidden lg:flex flex-col justify-between w-1/2 xl:w-[55%] relative p-12 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgb(30,58,138) 0%, rgb(37,99,235) 50%, rgb(126,34,206) 100%)",
        }}
      >
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        {/* Floating nodes */}
        {[
          { width: 120, height: 120, top: "10%", left: "15%", opacity: 0.3 },
          { width: 60, height: 60, top: "35%", left: "70%", opacity: 0.2 },
          { width: 90, height: 90, top: "60%", left: "25%", opacity: 0.2 },
          { width: 40, height: 40, top: "80%", left: "65%", opacity: 0.25 },
          { width: 150, height: 150, top: "75%", left: "5%", opacity: 0.1 },
          { width: 70, height: 70, top: "15%", left: "55%", opacity: 0.2 },
        ].map((n, i) => (
          <FloatingNode
            key={i}
            style={{
              width: n.width,
              height: n.height,
              top: n.top,
              left: n.left,
              opacity: n.opacity,
              background: "rgba(255,255,255,0.08)",
              borderColor: "rgba(255,255,255,0.15)",
            }}
          />
        ))}

        {/* Connection lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
          <line x1="20%" y1="15%" x2="60%" y2="38%" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="60%" y1="38%" x2="30%" y2="62%" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="30%" y1="62%" x2="68%" y2="80%" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="68%" y1="80%" x2="20%" y2="15%" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
        </svg>

        <div className="relative z-10">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-16">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/20 border border-white/30"
            >
              <Shield size={20} className="text-white" />
            </div>
            <span className="font-mono text-lg font-bold text-white tracking-wider">CYBERGUARD</span>
          </div>

          {/* Animated Shield Hero */}
          <div className="mb-10 relative">
            <div className="relative inline-block">
              {/* Outer rings */}
              {[120, 96, 72].map((size, i) => (
                <div
                  key={i}
                  className="absolute rounded-full border border-white/20"
                  style={{
                    width: size,
                    height: size,
                    top: `calc(50% - ${size / 2}px)`,
                    left: `calc(50% - ${size / 2}px)`,
                    animation: `spin ${20 + i * 10}s linear infinite${i % 2 === 1 ? " reverse" : ""}`,
                  }}
                />
              ))}
              <div
                className="relative z-10 w-20 h-20 rounded-2xl flex items-center justify-center bg-white/20 border border-white/40"
                style={{ animation: "pulse 3s ease-in-out infinite" }}
              >
                <Shield size={40} className="text-white" />
              </div>
            </div>
          </div>

          <h1 className="text-4xl xl:text-5xl font-black text-white leading-tight mb-4">
            Protect Your<br />
            <span className="text-white/90">Digital Life</span>
          </h1>
          <p className="text-white/80 text-lg mb-10 leading-relaxed max-w-sm">
            Join 500,000+ users who trust CyberGuard to assess, monitor, and strengthen their personal cybersecurity.
          </p>

          {/* Feature highlights */}
          <div className="space-y-4">
            {features.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-white/15 border border-white/25">
                  <Icon size={18} className="text-white" />
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">{label}</div>
                  <div className="text-xs text-white/70">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats at bottom */}
        <div className="relative z-10 flex gap-8 pt-8 border-t border-white/20">
          {[["500K+", "Users Protected"], ["50+", "Threat Categories"], ["99.9%", "Uptime SLA"]].map(([v, l]) => (
            <div key={l}>
              <div className="text-xl font-black font-mono text-white">{v}</div>
              <div className="text-xs text-white/60">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right auth panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 relative bg-gray-50">
        <div
          className={`w-full max-w-md relative z-10 transition-all duration-300 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <Shield size={20} className="text-blue-900" />
            <span className="font-mono font-bold text-slate-800 tracking-wider">CYBERGUARD</span>
          </div>

          {/* Auth card */}
          <div className="rounded-2xl p-7 sm:p-8 bg-white border border-gray-200 shadow-lg">
            {/* Header */}
            <div className="mb-7">
              <div
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono mb-4 border ${
                  mode === "login"
                    ? "bg-blue-100 border-blue-200 text-blue-900"
                    : "bg-purple-100 border-purple-200 text-purple-700"
                }`}
              >
                <Shield size={11} />
                {mode === "login" ? "SECURE LOGIN" : "NEW ACCOUNT"}
              </div>
              <h2 className="text-2xl font-black text-slate-800">
                {mode === "login" ? "Welcome Back" : "Create Your Account"}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                {mode === "login"
                  ? "Secure your digital world"
                  : "Join 500K+ protected users"}
              </p>
            </div>

            {/* Toggle tabs */}
            <div className="flex gap-1 p-1 rounded-xl mb-6 bg-gray-100">
              {(["login", "signup"] as const).map(m => (
                <button
                  key={m}
                  onClick={() => mode !== m && handleToggle()}
                  className="flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-300"
                  style={{
                    background: mode === m ? "white" : "transparent",
                    color: mode === m ? "rgb(30,58,138)" : "#94a3b8",
                    boxShadow: mode === m ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                  }}
                >
                  {m === "login" ? "Sign In" : "Sign Up"}
                </button>
              ))}
            </div>

            {/* Forms */}
            {mode === "login" ? (
              <>
                <LoginForm onToggle={handleToggle} />
                <div className="mt-5">
                  <SocialAuthButtons mode="login" />
                </div>
              </>
            ) : (
              <>
                <SignupForm onToggle={handleToggle} />
                <div className="mt-5">
                  <SocialAuthButtons mode="signup" />
                </div>
              </>
            )}
          </div>

          <p className="text-center text-xs text-slate-400 mt-5">
            Protected by end-to-end encryption · SOC 2 Type II Compliant
          </p>
        </div>
      </div>
    </div>
  );
}
