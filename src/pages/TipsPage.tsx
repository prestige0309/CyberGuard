import { useState, useEffect } from "react";
import { CheckCircle, Circle, ChevronDown, ChevronUp, Trophy, Target } from "lucide-react";
import { tipCategories, allTips } from "@/constants/tips";
import type { Tip } from "@/types";

const STORAGE_KEY = "cyberguard_completed_tips";

function getDifficultyStyle(difficulty: string) {
  switch (difficulty) {
    case "Easy": return "text-green-600 bg-green-50 border-green-200";
    case "Medium": return "text-amber-600 bg-amber-50 border-amber-200";
    case "Advanced": return "text-red-600 bg-red-50 border-red-200";
    default: return "";
  }
}

function TipItem({
  tip,
  completed,
  onToggle,
}: {
  tip: Tip;
  completed: boolean;
  onToggle: (id: string) => void;
}) {
  return (
    <div
      className={`flex items-start gap-4 p-4 rounded-xl transition-all duration-200 border ${
        completed
          ? "bg-green-50 border-green-200"
          : "border-transparent hover:bg-gray-50"
      }`}
    >
      <button
        onClick={() => onToggle(tip.id)}
        className="mt-0.5 flex-shrink-0 transition-all duration-200 hover:scale-110"
        aria-label={completed ? "Mark as incomplete" : "Mark as done"}
      >
        {completed ? (
          <CheckCircle size={22} className="text-green-600" />
        ) : (
          <Circle size={22} className="text-gray-300 hover:text-blue-600 transition-colors" />
        )}
      </button>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h4 className={`font-semibold text-sm leading-snug ${completed ? "text-slate-400 line-through" : "text-slate-800"}`}>
            {tip.title}
          </h4>
          <span className={`text-xs px-2 py-0.5 rounded border font-mono flex-shrink-0 ${getDifficultyStyle(tip.difficulty)}`}>
            {tip.difficulty}
          </span>
        </div>
        <p className={`text-xs leading-relaxed ${completed ? "text-slate-400" : "text-slate-500"}`}>
          {tip.description}
        </p>
      </div>
    </div>
  );
}

function CategorySection({
  category,
  completedIds,
  onToggle,
}: {
  category: typeof tipCategories[0];
  completedIds: Set<string>;
  onToggle: (id: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(true);
  const categoryCompleted = category.tips.filter(t => completedIds.has(t.id)).length;
  const total = category.tips.length;
  const progressPct = Math.round((categoryCompleted / total) * 100);

  return (
    <div className="glass-card overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{category.icon}</span>
          <div className="text-left">
            <h3 className="font-bold text-slate-800">{category.name}</h3>
            <div className="flex items-center gap-2 mt-0.5">
              <div className="w-20 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${progressPct}%`,
                    background: progressPct === 100 ? "#16a34a" : "linear-gradient(90deg, rgb(30,58,138), rgb(126,34,206))",
                  }}
                />
              </div>
              <span className="text-xs text-slate-400 font-mono">
                {categoryCompleted}/{total}
              </span>
              {categoryCompleted === total && (
                <span className="text-xs text-green-600 flex items-center gap-1">
                  <CheckCircle size={11} />
                  Complete!
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate-400">{progressPct}%</span>
          {isOpen ? (
            <ChevronUp size={16} className="text-slate-400" />
          ) : (
            <ChevronDown size={16} className="text-slate-400" />
          )}
        </div>
      </button>

      {isOpen && (
        <div className="border-t border-gray-200 px-4 py-2 space-y-1">
          {category.tips.map(tip => (
            <TipItem
              key={tip.id}
              tip={tip}
              completed={completedIds.has(tip.id)}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function TipsPage() {
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...completedIds]));
  }, [completedIds]);

  const handleToggle = (id: string) => {
    setCompletedIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const totalTips = allTips.length;
  const completedCount = completedIds.size;
  const progressPct = Math.round((completedCount / totalTips) * 100);

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black mb-4 text-slate-800">
            Protection <span className="gradient-text">Checklist</span>
          </h1>
          <p className="text-slate-500 max-w-xl mx-auto">
            Actionable security tips organized by category. Check off each tip as you implement it —
            your progress is saved automatically.
          </p>
        </div>

        {/* Progress Overview */}
        <div
          className={`rounded-2xl p-6 mb-8 border ${
            progressPct === 100
              ? "bg-green-50 border-green-200"
              : "bg-blue-50 border-blue-200"
          }`}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              {progressPct === 100 ? (
                <Trophy size={28} className="text-amber-500" />
              ) : (
                <Target size={28} className="text-blue-900" />
              )}
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  {progressPct === 100 ? "🎉 Security Checklist Complete!" : "Your Security Progress"}
                </h2>
                <p className="text-sm text-slate-500">
                  {completedCount} of {totalTips} tips completed
                </p>
              </div>
            </div>
            <div className="text-4xl font-black font-mono text-blue-900">
              {progressPct}%
            </div>
          </div>
          <div className="h-3 bg-white/70 rounded-full overflow-hidden border border-white">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${progressPct}%`,
                background: progressPct === 100
                  ? "#16a34a"
                  : "linear-gradient(90deg, rgb(30,58,138), rgb(126,34,206))",
              }}
            />
          </div>

          {/* Category mini stats */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mt-4">
            {tipCategories.map(cat => {
              const done = cat.tips.filter(t => completedIds.has(t.id)).length;
              const pct = Math.round((done / cat.tips.length) * 100);
              return (
                <div key={cat.id} className="text-center">
                  <div className="text-lg mb-0.5">{cat.icon}</div>
                  <div className="text-xs text-slate-500 font-mono">{pct}%</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-4">
          {tipCategories.map(category => (
            <CategorySection
              key={category.id}
              category={category}
              completedIds={completedIds}
              onToggle={handleToggle}
            />
          ))}
        </div>

        {/* Reset */}
        {completedCount > 0 && (
          <div className="text-center mt-8">
            <button
              onClick={() => setCompletedIds(new Set())}
              className="text-xs text-slate-400 hover:text-slate-600 transition-colors font-mono underline underline-offset-2"
            >
              Reset all progress
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
