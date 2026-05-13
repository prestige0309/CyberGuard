import { useState, useEffect } from "react";
import { Shield, RotateCcw, Share2, ChevronRight, CheckCircle } from "lucide-react";
import { quizQuestions, getRiskLevel, weakAreaRecommendations } from "@/constants/quizData";
import type { QuizAnswer, QuizResult } from "@/types";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from "recharts";
import { toast } from "sonner";

// Score Gauge SVG
function ScoreGauge({ score }: { score: number }) {
  const risk = getRiskLevel(score);
  const radius = 80;
  const circumference = Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <svg width="220" height="130" viewBox="0 0 220 130">
        {/* Background arc */}
        <path
          d="M 20 110 A 90 90 0 0 1 200 110"
          fill="none"
          stroke="rgb(229,231,235)"
          strokeWidth="14"
          strokeLinecap="round"
        />
        {/* Score arc */}
        <path
          d="M 20 110 A 90 90 0 0 1 200 110"
          fill="none"
          stroke={risk.color}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 1.5s ease-out",
          }}
        />
        {/* Score text */}
        <text x="110" y="95" textAnchor="middle" fill="#1e293b" fontSize="36" fontWeight="700" fontFamily="JetBrains Mono">
          {score}
        </text>
        <text x="110" y="115" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="Inter">
          out of 100
        </text>
      </svg>
      <div
        className={`mt-2 px-4 py-1.5 rounded-full text-sm font-mono font-black tracking-widest border ${risk.bg} ${risk.border} ${risk.textColor}`}
      >
        {risk.label} RISK
      </div>
    </div>
  );
}

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<QuizResult | null>(() => {
    const saved = localStorage.getItem("cyberguard_quiz_result");
    return saved ? JSON.parse(saved) : null;
  });
  const [animating, setAnimating] = useState(false);

  const currentQuestion = quizQuestions[step - 1];
  const progress = step === 0 ? 0 : step > quizQuestions.length ? 100 : Math.round((step / quizQuestions.length) * 100);

  const handleStart = () => {
    setStep(1);
    setAnswers([]);
    setSelected(null);
    setResult(null);
  };

  const handleSelect = (optionId: string) => {
    setSelected(optionId);
  };

  const handleNext = () => {
    if (!selected || !currentQuestion) return;
    const option = currentQuestion.options.find(o => o.id === selected)!;
    const newAnswers = [...answers, {
      questionId: currentQuestion.id,
      category: currentQuestion.category,
      optionId: selected,
      score: option.score,
    }];
    setAnswers(newAnswers);
    setAnimating(true);
    setTimeout(() => {
      if (step < quizQuestions.length) {
        setStep(step + 1);
        setSelected(null);
      } else {
        const categoryScores: Record<string, number> = {};
        newAnswers.forEach(a => {
          if (!categoryScores[a.category]) categoryScores[a.category] = 0;
          categoryScores[a.category] = a.score;
        });
        const totalScore = Math.round(
          newAnswers.reduce((sum, a) => sum + a.score, 0) / newAnswers.length
        );
        const weakAreas = newAnswers.filter(a => a.score < 50).map(a => a.category);
        const r: QuizResult = {
          totalScore,
          categoryScores,
          answers: newAnswers,
          completedAt: new Date().toISOString(),
          weakAreas: [...new Set(weakAreas)],
        };
        setResult(r);
        localStorage.setItem("cyberguard_quiz_result", JSON.stringify(r));

        const history = JSON.parse(localStorage.getItem("cyberguard_quiz_history") || "[]");
        history.push(r);
        if (history.length > 5) history.shift();
        localStorage.setItem("cyberguard_quiz_history", JSON.stringify(history));
        setStep(quizQuestions.length + 1);
      }
      setAnimating(false);
    }, 300);
  };

  const handleRetake = () => {
    setStep(0);
    setAnswers([]);
    setSelected(null);
    setResult(null);
  };

  const handleShare = () => {
    if (!result) return;
    const risk = getRiskLevel(result.totalScore);
    const text = `🛡️ My CyberGuard Risk Score: ${result.totalScore}/100 — Risk Level: ${risk.label}. Take your free cybersecurity assessment at CyberGuard!`;
    navigator.clipboard.writeText(text);
    toast.success("Score copied to clipboard!", { description: "Share your results with friends." });
  };

  const radarData = result ? Object.entries(result.categoryScores).map(([cat, score]) => ({
    category: cat,
    score,
    fullMark: 100,
  })) : [];

  // Intro screen
  if (step === 0) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="glass-card p-10">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 bg-blue-100 border border-blue-200">
              <Shield size={40} className="text-blue-900" />
            </div>
            <h1 className="text-3xl font-black mb-4 text-slate-800">Cyber Risk Assessment</h1>
            <p className="text-slate-500 mb-8 leading-relaxed">
              Answer 8 questions about your cybersecurity habits and receive a personalized
              <span className="text-slate-800 font-semibold"> Cyber Risk Score</span> with
              actionable recommendations. Takes about 3 minutes.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[["8", "Questions"], ["~3", "Minutes"], ["Free", "Always"]].map(([v, l]) => (
                <div key={l} className="text-center p-3 rounded-lg bg-blue-50 border border-blue-100">
                  <div className="text-2xl font-black text-blue-900 font-mono">{v}</div>
                  <div className="text-xs text-slate-500">{l}</div>
                </div>
              ))}
            </div>
            {result && (
              <div className="mb-6 p-4 rounded-lg text-sm bg-green-50 border border-green-200">
                <div className="flex items-center gap-2 text-green-600 mb-1">
                  <CheckCircle size={14} />
                  Previous score: <span className="font-mono font-bold">{result.totalScore}/100</span>
                </div>
                <div className="text-slate-500 text-xs">Retake to update your score</div>
              </div>
            )}
            <button onClick={handleStart} className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-lg">
              <Shield size={20} />
              Start Assessment
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Results screen
  if (step === quizQuestions.length + 1 && result) {
    const risk = getRiskLevel(result.totalScore);
    return (
      <div className="min-h-screen pt-24 pb-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black mb-2 text-slate-800">Your Cyber Risk Report</h1>
            <p className="text-slate-500">Based on your answers, here is your personalized security profile</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            {/* Score Card */}
            <div className="glass-card p-8 flex flex-col items-center">
              <h2 className="text-lg font-bold mb-6 text-slate-800">Overall Risk Score</h2>
              <ScoreGauge score={result.totalScore} />
              <div className="mt-6 w-full space-y-2">
                {Object.entries(result.categoryScores).map(([cat, score]) => (
                  <div key={cat}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-500">{cat}</span>
                      <span className={`font-mono ${score >= 70 ? "text-green-600" : score >= 40 ? "text-amber-600" : "text-red-500"}`}>
                        {score}
                      </span>
                    </div>
                    <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${score}%`,
                          background: score >= 70 ? "#16a34a" : score >= 40 ? "#d97706" : "#ef4444",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Radar Chart */}
            <div className="glass-card p-8">
              <h2 className="text-lg font-bold mb-4 text-slate-800">Security Profile Radar</h2>
              <ResponsiveContainer width="100%" height={220}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(30,58,138,0.1)" />
                  <PolarAngleAxis dataKey="category" tick={{ fill: "#64748b", fontSize: 11 }} />
                  <Radar
                    name="Score"
                    dataKey="score"
                    stroke="rgb(30,58,138)"
                    fill="rgba(30,58,138,0.12)"
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recommendations */}
          {result.weakAreas.length > 0 && (
            <div className="glass-card p-6 mb-6">
              <h2 className="text-lg font-bold mb-5 flex items-center gap-2 text-slate-800">
                <span className="text-red-500">⚠</span>
                Areas Requiring Immediate Attention
              </h2>
              <div className="space-y-4">
                {result.weakAreas.map((area) => {
                  const rec = weakAreaRecommendations[area];
                  if (!rec) return null;
                  return (
                    <div
                      key={area}
                      className="rounded-lg p-4 bg-red-50 border border-red-200"
                    >
                      <h3 className="font-semibold text-amber-700 mb-2">{rec.title}</h3>
                      <ul className="space-y-1.5">
                        {rec.tips.map((tip, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                            <ChevronRight size={14} className="text-blue-600 mt-0.5 flex-shrink-0" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button onClick={handleRetake} className="btn-secondary flex items-center justify-center gap-2 flex-1 py-3">
              <RotateCcw size={16} />
              Retake Quiz
            </button>
            <button onClick={handleShare} className="btn-primary flex items-center justify-center gap-2 flex-1 py-3">
              <Share2 size={16} />
              Share Your Score
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Question screen
  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-2xl mx-auto px-4">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-xs text-slate-400 mb-2">
            <span className="font-mono">Question {step} of {quizQuestions.length}</span>
            <span className="font-mono">{progress}% complete</span>
          </div>
          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, rgb(30,58,138), rgb(126,34,206))",
              }}
            />
          </div>
          <div className="flex gap-1.5 mt-2">
            {quizQuestions.map((_, i) => (
              <div
                key={i}
                className="flex-1 h-1 rounded-full transition-all duration-300"
                style={{
                  background: i < step - 1 ? "#16a34a" : i === step - 1 ? "rgb(30,58,138)" : "rgb(229,231,235)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Question Card */}
        <div className={`glass-card p-8 transition-opacity duration-300 ${animating ? "opacity-0" : "opacity-100"}`}>
          <div
            className="inline-block px-2.5 py-1 rounded text-xs font-mono mb-4 bg-blue-100 text-blue-900 border border-blue-200"
          >
            {currentQuestion?.category}
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-6 leading-snug">
            {currentQuestion?.question}
          </h2>

          <div className="space-y-3">
            {currentQuestion?.options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleSelect(option.id)}
                className="w-full text-left p-4 rounded-xl transition-all duration-200 border"
                style={{
                  background: selected === option.id ? "rgb(239,246,255)" : "rgb(249,250,251)",
                  borderColor: selected === option.id ? "rgba(30,58,138,0.5)" : "rgb(229,231,235)",
                  boxShadow: selected === option.id ? "0 0 0 3px rgba(30,58,138,0.08)" : "none",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200"
                    style={{
                      borderColor: selected === option.id ? "rgb(30,58,138)" : "rgb(203,213,225)",
                      background: selected === option.id ? "rgb(30,58,138)" : "transparent",
                    }}
                  >
                    {selected === option.id && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  <span className={`text-sm font-medium ${selected === option.id ? "text-blue-900" : "text-slate-700"}`}>
                    {option.text}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={!selected}
            className={`w-full mt-6 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
              selected
                ? "btn-primary"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {step === quizQuestions.length ? "See My Results" : "Next Question"}
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
