import { useState, useEffect } from "react";
import { Lightbulb, X, ChevronRight, ChevronLeft } from "lucide-react";
import { allTips } from "@/constants/tips";

const DAILY_TIPS = allTips.slice(0, 10);

export default function QuickTipWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [tipIndex, setTipIndex] = useState(() => Math.floor(Math.random() * DAILY_TIPS.length));
  const [hasNewTip, setHasNewTip] = useState(true);

  const tip = DAILY_TIPS[tipIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex((i) => (i + 1) % DAILY_TIPS.length);
      setHasNewTip(true);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    setHasNewTip(false);
  };

  const prev = () => setTipIndex((i) => (i - 1 + DAILY_TIPS.length) % DAILY_TIPS.length);
  const next = () => setTipIndex((i) => (i + 1) % DAILY_TIPS.length);

  const difficultyColors: Record<string, string> = {
    Easy: "text-green-600 bg-green-50 border-green-200",
    Medium: "text-amber-600 bg-amber-50 border-amber-200",
    Advanced: "text-red-600 bg-red-50 border-red-200",
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
      {/* Expanded panel */}
      {isOpen && (
        <div
          className="w-72 rounded-xl p-4 shadow-xl bg-white border border-gray-200"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Lightbulb size={14} className="text-blue-900" />
              <span className="text-xs font-semibold text-blue-900 tracking-wider uppercase">
                Quick Tip
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-slate-700 transition-colors"
            >
              <X size={14} />
            </button>
          </div>

          <h4 className="text-sm font-semibold text-slate-800 mb-2 leading-snug">
            {tip.title}
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed mb-3">
            {tip.description}
          </p>

          <div className="flex items-center justify-between">
            <span className={`text-xs px-2 py-0.5 rounded border font-mono ${difficultyColors[tip.difficulty]}`}>
              {tip.difficulty}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={prev}
                className="w-6 h-6 rounded flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-gray-100 transition-colors"
              >
                <ChevronLeft size={12} />
              </button>
              <span className="text-xs text-slate-400 font-mono">
                {tipIndex + 1}/{DAILY_TIPS.length}
              </span>
              <button
                onClick={next}
                className="w-6 h-6 rounded flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-gray-100 transition-colors"
              >
                <ChevronRight size={12} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Trigger button */}
      <button
        onClick={isOpen ? () => setIsOpen(false) : handleOpen}
        className="relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg bg-blue-900 hover:bg-blue-800"
        aria-label="Quick security tip"
      >
        <Lightbulb size={20} className="text-white" />
        {hasNewTip && !isOpen && (
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white animate-pulse" />
        )}
      </button>
    </div>
  );
}
