import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Shield, ArrowRight, Users, BookOpen, Zap, Lock, Eye, Wifi, ChevronRight } from "lucide-react";
import { threats } from "@/constants/threats";
import { useAuth } from "@/context/AuthContext";

// Particle component
function Particles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 1,
    left: Math.random() * 100,
    delay: Math.random() * 10,
    duration: Math.random() * 15 + 10,
    opacity: Math.random() * 0.3 + 0.05,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            bottom: 0,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            background: p.id % 3 === 0 ? "#1e3a8a" : p.id % 3 === 1 ? "#7e22ce" : "#3b82f6",
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  );
}

// Animated counter
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const duration = 1500;
        const step = Math.ceil(target / (duration / 16));
        const timer = setInterval(() => {
          start += step;
          if (start >= target) {
            setCount(target);
            clearInterval(timer);
          } else {
            setCount(start);
          }
        }, 16);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="font-mono font-bold text-blue-900">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  { icon: Users, label: "Users Protected", value: 500000, suffix: "+" },
  { icon: BookOpen, label: "Threat Categories", value: 50, suffix: "+" },
  { icon: Zap, label: "Security Tips", value: 100, suffix: "+" },
  { icon: Shield, label: "Assessments Done", value: 1200000, suffix: "+" },
];

const features = [
  {
    icon: Shield,
    title: "AI-Powered Risk Score",
    description: "Complete our 24-question assessment across 4 security domains and receive a weighted Risk Score with personalised recommendations.",
    href: "/assessment",
    color: "text-blue-900",
    bg: "bg-blue-100",
    border: "border-blue-200",
  },
  {
    icon: Eye,
    title: "Threat Intelligence Library",
    description: "Explore 12+ cyber threat categories with detailed explanations, severity ratings, and prevention guides.",
    href: "/threats",
    color: "text-purple-700",
    bg: "bg-purple-100",
    border: "border-purple-200",
  },
  {
    icon: Lock,
    title: "Protection Checklist",
    description: "30+ actionable security tips organized by category with progress tracking across sessions.",
    href: "/tips",
    color: "text-green-600",
    bg: "bg-green-100",
    border: "border-green-200",
  },
  {
    icon: Wifi,
    title: "Security Dashboard",
    description: "Visualize your risk profile with radar charts showing strengths and vulnerabilities by category.",
    href: "/dashboard",
    color: "text-amber-600",
    bg: "bg-amber-100",
    border: "border-amber-200",
  },
];

// Helper: a button/link that routes to a protected page, or to /auth if not logged in
function ProtectedLink({
  to,
  className,
  children,
}: {
  to: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleClick = (e: React.MouseEvent) => {
    if (!isAuthenticated) {
      e.preventDefault();
      navigate("/auth");
    }
  };

  return (
    <Link to={to} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}

export default function HomePage() {
  const [typedText, setTypedText] = useState("");
  const fullText = "Know Your Cyber Risks.";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setTypedText(fullText.slice(0, i + 1));
      i++;
      if (i >= fullText.length) clearInterval(timer);
    }, 60);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
        {/* Background */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #eff6ff 0%, #f5f3ff 50%, #f0fdf4 100%)",
          }}
        />
        <div className="absolute inset-0 cyber-grid opacity-60" />
        <Particles />

        {/* Glow orbs */}
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #bfdbfe, transparent)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #e9d5ff, transparent)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono mb-6 border bg-blue-100 border-blue-200 text-blue-900"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                LIVE THREAT MONITORING ACTIVE
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
                <span className="text-slate-800">{typedText}</span>
                <span className="animate-blink text-blue-900">|</span>
                <br />
                <span
                  className="gradient-text"
                  style={{ lineHeight: "1.2" }}
                >
                  Protect Your Digital Life.
                </span>
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-xl">
                CyberGuard gives you the tools to understand your personal cybersecurity risks,
                learn about emerging threats, and take action — no technical expertise required.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link
                  to="/assessment"
                  className="btn-primary flex items-center justify-center gap-2 text-base px-8 py-4"
                >
                  <Shield size={18} />
                  Take the Risk Assessment
                  <ArrowRight size={16} />
                </Link>
                <ProtectedLink
                  to="/threats"
                  className="btn-secondary flex items-center justify-center gap-2 text-base px-8 py-4"
                >
                  Learn About Threats
                </ProtectedLink>
              </div>

              {/* Trust indicators */}
              <div className="flex flex-wrap gap-6">
                {["100% Free", "100% Client-Side", "Privacy First"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Shield Visual */}
            <div className="relative flex items-center justify-center">
              <div className="relative w-72 h-72 flex items-center justify-center">
                {/* Outer rings */}
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="absolute rounded-full border"
                    style={{
                      width: `${100 + i * 50}px`,
                      height: `${100 + i * 50}px`,
                      borderColor: `rgba(30,58,138,${0.12 - i * 0.03})`,
                      animation: `spin ${8 + i * 3}s linear ${i % 2 === 0 ? "reverse" : "normal"} infinite`,
                    }}
                  />
                ))}

                {/* Shield */}
                <div
                  className="w-32 h-32 rounded-3xl flex items-center justify-center animate-float"
                  style={{
                    background: "linear-gradient(135deg, rgba(30,58,138,0.1), rgba(126,34,206,0.1))",
                    border: "2px solid rgba(30,58,138,0.25)",
                    boxShadow: "0 8px 40px rgba(30,58,138,0.15), 0 2px 8px rgba(0,0,0,0.06)",
                  }}
                >
                  <Shield size={64} className="text-blue-900" />
                </div>

                {/* Floating badges */}
                {[
                  { label: "ENCRYPTED", pos: "top-4 right-0", color: "text-green-600" },
                  { label: "PROTECTED", pos: "bottom-4 left-0", color: "text-blue-900" },
                  { label: "MONITORED", pos: "top-1/2 -right-8", color: "text-purple-700" },
                ].map(({ label, pos, color }) => (
                  <div
                    key={label}
                    className={`absolute ${pos} bg-white border border-gray-200 shadow-sm px-3 py-1.5 ${color} text-xs font-mono font-bold rounded-lg`}
                  >
                    ◆ {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-gray-200 py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(({ icon: Icon, label, value, suffix }) => (
              <div key={label} className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-blue-100 border border-blue-200"
                >
                  <Icon size={18} className="text-blue-900" />
                </div>
                <div>
                  <div className="text-xl font-bold">
                    <AnimatedCounter target={value} suffix={suffix} />
                  </div>
                  <div className="text-xs text-slate-500">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-slate-800">
            Everything You Need to <span className="gradient-text">Stay Secure</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            A comprehensive cybersecurity awareness platform built for everyone —
            from beginners to security-conscious professionals.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, description, href, color, bg, border }) => {
            const isProtected = ["/quiz", "/threats", "/dashboard"].includes(href) && href !== "/assessment";
            const CardLink = isProtected ? ProtectedLink : Link;
            return (
              <CardLink
                key={title}
                to={href}
                className="glass-card-hover p-6 group"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 ${bg} border ${border}`}
                >
                  <Icon size={22} className={color} />
                </div>
                <h3 className={`font-bold text-slate-800 mb-2 group-hover:text-blue-900 transition-colors`}>
                  {title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-4">{description}</p>
                <div className={`flex items-center gap-1 text-xs font-medium ${color}`}>
                  Explore <ChevronRight size={12} />
                </div>
              </CardLink>
            );
          })}
        </div>
      </section>

      {/* Threat Preview */}
      <section className="py-16 border-t border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl font-bold mb-1 text-slate-800">Top Cyber Threats</h2>
              <p className="text-slate-500 text-sm">The most dangerous threats targeting individuals today</p>
            </div>
            <ProtectedLink to="/threats" className="btn-secondary text-sm px-4 py-2 hidden sm:flex items-center gap-2">
              View All <ChevronRight size={14} />
            </ProtectedLink>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {threats.filter(t => t.severity === "Critical").slice(0, 3).map((threat) => (
              <div key={threat.id} className="glass-card-hover p-5">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">{threat.icon}</span>
                  <span className="severity-critical">{threat.severity}</span>
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{threat.name}</h3>
                <p className="text-sm text-slate-500 line-clamp-2">{threat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center bg-white">
        <div className="max-w-2xl mx-auto px-4">
          <div
            className="rounded-2xl p-10 border border-blue-200"
            style={{
              background: "linear-gradient(135deg, #eff6ff, #f5f3ff)",
            }}
          >
            <Shield size={48} className="text-blue-900 mx-auto mb-6" />
            <h2 className="text-3xl font-black mb-4 text-slate-800">
              How Vulnerable Are You?
            </h2>
            <p className="text-slate-600 mb-8">
              Take our 24-question cybersecurity risk assessment across 4 security domains and get your
              personalised Risk Score with actionable recommendations tailored to your weakest areas.
            </p>
            <Link to="/assessment" className="btn-primary inline-flex items-center gap-2 text-lg px-10 py-4">
              <Shield size={20} />
              Start Free Assessment
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
