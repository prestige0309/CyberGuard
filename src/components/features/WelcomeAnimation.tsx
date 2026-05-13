import { useEffect, useState } from "react";
import { Shield } from "lucide-react";

interface Props {
  onComplete: () => void;
}

const bootLines = [
  "Initializing CyberGuard v2.4.1...",
  "Loading threat intelligence database...",
  "Calibrating risk assessment engine...",
  "Establishing secure connection...",
  "All systems operational.",
  "Welcome to CyberGuard.",
];

export default function WelcomeAnimation({ onComplete }: Props) {
  const [lines, setLines] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"boot" | "fade">("boot");

  useEffect(() => {
    let lineIndex = 0;
    const addLine = () => {
      if (lineIndex < bootLines.length) {
        setLines((prev) => [...prev, bootLines[lineIndex]]);
        setProgress(Math.round(((lineIndex + 1) / bootLines.length) * 100));
        lineIndex++;
        setTimeout(addLine, 300 + Math.random() * 200);
      } else {
        setTimeout(() => setPhase("fade"), 600);
        setTimeout(onComplete, 1400);
      }
    };
    setTimeout(addLine, 400);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center transition-opacity duration-700 ${
        phase === "fade" ? "opacity-0" : "opacity-100"
      }`}
      style={{ background: "linear-gradient(135deg, rgb(30,58,138), rgb(126,34,206))" }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      {/* Scan line */}
      <div
        className="absolute left-0 right-0 h-px pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
          animation: "scanLine 2s linear infinite",
        }}
      />

      <div className="relative z-10 flex flex-col items-center max-w-lg w-full px-8">
        {/* Shield */}
        <div className="mb-8 relative">
          <Shield
            size={72}
            className="text-white animate-pulse-glow"
          />
          <div
            className="absolute inset-0 rounded-full animate-ping"
            style={{ background: "rgba(255,255,255,0.1)" }}
          />
        </div>

        <h1 className="font-mono text-2xl font-bold text-white mb-8 tracking-widest">
          CYBERGUARD
        </h1>

        {/* Terminal */}
        <div
          className="w-full rounded-lg p-4 mb-6 font-mono text-xs"
          style={{
            background: "rgba(0,0,0,0.3)",
            border: "1px solid rgba(255,255,255,0.2)",
            minHeight: "160px",
          }}
        >
          {lines.map((line, i) => (
            <div
              key={i}
              className={`mb-1 ${i === lines.length - 1 ? "text-white" : "text-white/70"}`}
            >
              <span className="text-green-400 mr-2">▶</span>
              {line}
              {i === lines.length - 1 && (
                <span className="ml-1 animate-blink text-white">█</span>
              )}
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300 bg-white"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-2 text-xs font-mono text-white/70">
          {progress}% loaded
        </div>
      </div>
    </div>
  );
}
