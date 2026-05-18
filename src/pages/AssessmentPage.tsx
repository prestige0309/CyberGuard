import { useState, useEffect, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Shield, ChevronRight, ChevronLeft, Home, AlertCircle, Presentation, UserCheck, UserX } from "lucide-react";
import { seedDemoData, DEMO_SECURE, DEMO_VULNERABLE } from "@/constants/demoSeeds";
import {
  DOMAINS,
  ASSESSMENT_QUESTIONS,
  computeScores,
  saveSubmission,
  type DomainKey,
  type AssessmentResult,
} from "@/constants/assessmentData";

// ── Section header metadata ───────────────────────────────────────────────────
const SECTION_LABELS: Record<DomainKey, string> = {
  password: "Password Security",
  phishing: "Phishing & Scam Awareness",
  device: "Device & Network Security",
  social: "Social Media Privacy",
};

// Group questions by domain in display order
const DOMAIN_ORDER: DomainKey[] = ["password", "phishing", "device", "social"];

const questionsByDomain: Record<DomainKey, typeof ASSESSMENT_QUESTIONS> = {
  password: ASSESSMENT_QUESTIONS.filter(q => q.domain === "password"),
  phishing: ASSESSMENT_QUESTIONS.filter(q => q.domain === "phishing"),
  device: ASSESSMENT_QUESTIONS.filter(q => q.domain === "device"),
  social: ASSESSMENT_QUESTIONS.filter(q => q.domain === "social"),
};

// Flatten questions in domain order
const ORDERED_QUESTIONS = DOMAIN_ORDER.flatMap(d => questionsByDomain[d]);

// Which section (0-indexed) does question index belong to?
function getSectionForIndex(idx: number): number {
  let count = 0;
  for (let s = 0; s < DOMAIN_ORDER.length; s++) {
    count += questionsByDomain[DOMAIN_ORDER[s]].length;
    if (idx < count) return s;
  }
  return DOMAIN_ORDER.length - 1;
}

// ── Step indicator component ──────────────────────────────────────────────────
function SectionStepper({ currentSection, totalSections }: { currentSection: number; totalSections: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {DOMAINS.map((domain, i) => {
        const done = i < currentSection;
        const active = i === currentSection;
        return (
          <div key={domain.key} className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300"
                style={{
                  background: done ? "#16a34a" : active ? "#1e3a8a" : "#e5e7eb",
                  color: done || active ? "#fff" : "#9ca3af",
                  boxShadow: active ? "0 0 0 4px rgba(30,58,138,0.15)" : "none",
                }}
              >
                {done ? "✓" : i + 1}
              </div>
              <span
                className="text-xs font-medium hidden sm:block text-center max-w-[80px] leading-tight"
                style={{ color: active ? "#1e3a8a" : done ? "#16a34a" : "#9ca3af" }}
              >
                {domain.icon} {domain.label.split(" ")[0]}
              </span>
            </div>
            {i < totalSections - 1 && (
              <div
                className="h-0.5 w-8 sm:w-14 rounded-full transition-all duration-500"
                style={{ background: i < currentSection ? "#16a34a" : "#e5e7eb" }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function AssessmentPage() {
  const navigate = useNavigate();

  // -1 = intro, 0..N-1 = question index, N = computing/done
  const [questionIndex, setQuestionIndex] = useState<number>(-1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const [showValidationError, setShowValidationError] = useState(false);

  const totalQuestions = ORDERED_QUESTIONS.length;
  const isIntro = questionIndex === -1;
  const isDone = questionIndex >= totalQuestions;

  const currentQuestion = !isIntro && !isDone ? ORDERED_QUESTIONS[questionIndex] : null;
  const currentSection = currentQuestion ? getSectionForIndex(questionIndex) : (isDone ? DOMAIN_ORDER.length - 1 : 0);
  const progressPct = isIntro ? 0 : isDone ? 100 : Math.round((questionIndex / totalQuestions) * 100);

  // Restore saved answer when navigating back
  useEffect(() => {
    if (currentQuestion) {
      setSelected(answers[currentQuestion.id] ?? null);
      setShowValidationError(false);
    }
  }, [questionIndex]);

  const handleStart = () => {
    setQuestionIndex(0);
    setAnswers({});
    setSelected(null);
  };

  const handleSelect = (optionId: string) => {
    setSelected(optionId);
    setShowValidationError(false);
  };

  const handleNext = useCallback(() => {
    if (!currentQuestion) return;

    if (!selected) {
      setShowValidationError(true);
      return;
    }

    const newAnswers = { ...answers, [currentQuestion.id]: selected };
    setAnswers(newAnswers);

    setTransitioning(true);
    setTimeout(() => {
      if (questionIndex + 1 < totalQuestions) {
        setQuestionIndex(questionIndex + 1);
        setSelected(newAnswers[ORDERED_QUESTIONS[questionIndex + 1]?.id] ?? null);
      } else {
        // All questions answered — compute and save
        const computed = computeScores(newAnswers);
        const result: AssessmentResult = {
          id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
          createdAt: new Date().toISOString(),
          answers: newAnswers,
          ...computed,
        };
        saveSubmission(result);
        navigate(`/assessment/results/${result.id}`);
      }
      setTransitioning(false);
    }, 250);
  }, [currentQuestion, selected, answers, questionIndex, totalQuestions, navigate]);

  const handleBack = () => {
    if (questionIndex <= 0) {
      setQuestionIndex(-1);
      return;
    }
    setTransitioning(true);
    setTimeout(() => {
      setQuestionIndex(questionIndex - 1);
      setTransitioning(false);
    }, 200);
  };

  // ── Intro screen ────────────────────────────────────────────────────────────
  if (isIntro) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-20 pb-16 px-4">
        <div className="max-w-2xl w-full">
          <div className="glass-card p-8 sm:p-10">
            {/* Header */}
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center bg-blue-100 border border-blue-200">
                <Shield size={40} className="text-blue-900" />
              </div>
            </div>

            <h1 className="text-3xl font-black text-slate-800 text-center mb-3">
              Cybersecurity Risk Assessment
            </h1>
            <p className="text-slate-500 text-center mb-8 leading-relaxed">
              Answer 24 questions across 4 domains. We'll calculate your personalised risk score and
              provide actionable recommendations based on your weakest areas.
            </p>

            {/* Domain overview */}
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {DOMAINS.map((d, i) => (
                <div
                  key={d.key}
                  className="flex items-start gap-3 p-4 rounded-xl border"
                  style={{ background: d.bgColor, borderColor: d.borderColor }}
                >
                  <span className="text-2xl">{d.icon}</span>
                  <div>
                    <div className="font-semibold text-slate-800 text-sm">{d.label}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{d.description}</div>
                    <div
                      className="text-xs font-mono font-bold mt-1"
                      style={{ color: d.color }}
                    >
                      Weight: {Math.round(d.weight * 100)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[["24", "Questions"], ["~8", "Minutes"], ["100%", "Free"]].map(([v, l]) => (
                <div key={l} className="text-center p-3 rounded-lg bg-blue-50 border border-blue-100">
                  <div className="text-2xl font-black text-blue-900 font-mono">{v}</div>
                  <div className="text-xs text-slate-500">{l}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/"
                className="btn-secondary flex items-center justify-center gap-2 py-3 flex-1"
              >
                <Home size={16} />
                Back to Home
              </Link>
              <button
                onClick={handleStart}
                className="btn-primary flex items-center justify-center gap-2 py-3 flex-1 text-base"
              >
                <Shield size={18} />
                Start Assessment
                <ChevronRight size={16} />
              </button>
            </div>

            {/* ── Presentation Demo Panel ──────────────────────────────── */}
            <div className="mt-6 border-t border-dashed border-gray-200 pt-6">
              <div className="flex items-center gap-2 mb-3">
                <Presentation size={14} className="text-slate-400" />
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Presentation Demo Mode</span>
              </div>
              <p className="text-xs text-slate-400 mb-4">
                Skip the questionnaire and jump straight to a pre-built result for demo purposes.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    seedDemoData();
                    navigate(`/assessment/results/${DEMO_SECURE.id}`);
                  }}
                  className="flex items-center gap-3 p-4 rounded-xl border-2 border-green-200 bg-green-50 hover:bg-green-100 transition-all duration-200 text-left group"
                >
                  <div className="w-9 h-9 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
                    <UserCheck size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-green-800 text-sm">Chibuzor — Low Risk</div>
                    <div className="text-xs text-green-600 font-mono">Score: 100 / 100</div>
                    <div className="text-xs text-slate-500 mt-0.5">Near-perfect security habits</div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    seedDemoData();
                    navigate(`/assessment/results/${DEMO_VULNERABLE.id}`);
                  }}
                  className="flex items-center gap-3 p-4 rounded-xl border-2 border-red-200 bg-red-50 hover:bg-red-100 transition-all duration-200 text-left group"
                >
                  <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0">
                    <UserX size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-red-800 text-sm">Adaeze — Critical Risk</div>
                    <div className="text-xs text-red-600 font-mono">Score: 7 / 100</div>
                    <div className="text-xs text-slate-500 mt-0.5">Highly vulnerable across all areas</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Question screen ─────────────────────────────────────────────────────────
  if (currentQuestion) {
    const domainMeta = DOMAINS.find(d => d.key === currentQuestion.domain)!;
    const sectionQuestions = questionsByDomain[currentQuestion.domain];
    const posInSection = sectionQuestions.findIndex(q => q.id === currentQuestion.id) + 1;

    return (
      <div className="min-h-screen bg-gray-50 pt-20 pb-16 px-4">
        <div className="max-w-2xl mx-auto">

          {/* Section stepper */}
          <SectionStepper currentSection={currentSection} totalSections={DOMAINS.length} />

          {/* Progress bar */}
          <div className="mb-6">
            <div className="flex justify-between text-xs text-slate-400 mb-2">
              <span className="font-mono">
                Section {currentSection + 1} of {DOMAINS.length}: {SECTION_LABELS[currentQuestion.domain]}
              </span>
              <span className="font-mono">
                {questionIndex + 1} / {totalQuestions}
              </span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${progressPct}%`,
                  background: "linear-gradient(90deg, #1e3a8a, #7e22ce)",
                }}
              />
            </div>
            <div className="text-right text-xs text-slate-400 font-mono mt-1">
              {progressPct}% complete
            </div>
          </div>

          {/* Question card */}
          <div
            className={`glass-card p-6 sm:p-8 transition-all duration-250 ${transitioning ? "opacity-0 translate-y-1" : "opacity-100 translate-y-0"
              }`}
          >
            {/* Domain badge */}
            <div className="flex items-center gap-2 mb-5">
              <span className="text-xl">{domainMeta.icon}</span>
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold border"
                style={{
                  background: domainMeta.bgColor,
                  borderColor: domainMeta.borderColor,
                  color: domainMeta.color,
                }}
              >
                {domainMeta.label} · Q{posInSection} of {sectionQuestions.length}
              </span>
            </div>

            {/* Question text */}
            <h2 className="text-lg sm:text-xl font-bold text-slate-800 mb-6 leading-snug">
              {currentQuestion.question}
            </h2>

            {/* Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option) => {
                const isSelected = selected === option.id;
                return (
                  <button
                    key={option.id}
                    onClick={() => handleSelect(option.id)}
                    className="w-full text-left p-4 rounded-xl transition-all duration-200 border-2 group"
                    style={{
                      background: isSelected ? "#eff6ff" : "#f9fafb",
                      borderColor: isSelected ? "#1e3a8a" : "#e5e7eb",
                      boxShadow: isSelected ? "0 0 0 3px rgba(30,58,138,0.08)" : "none",
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200"
                        style={{
                          borderColor: isSelected ? "#1e3a8a" : "#cbd5e1",
                          background: isSelected ? "#1e3a8a" : "transparent",
                        }}
                      >
                        {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                      <span
                        className="text-sm font-medium leading-snug"
                        style={{ color: isSelected ? "#1e3a8a" : "#374151" }}
                      >
                        {option.text}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Validation error */}
            {showValidationError && (
              <div className="mt-4 flex items-center gap-2 text-red-600 text-sm">
                <AlertCircle size={15} />
                Please select an answer before continuing.
              </div>
            )}

            {/* Navigation */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleBack}
                className="btn-secondary flex items-center justify-center gap-2 py-3 px-5 flex-shrink-0"
              >
                <ChevronLeft size={16} />
                Back
              </button>
              <button
                onClick={handleNext}
                className="btn-primary flex items-center justify-center gap-2 py-3 flex-1"
              >
                {questionIndex + 1 === totalQuestions ? "See My Results" : "Next"}
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Quit link */}
          <div className="text-center mt-6">
            <Link to="/" className="text-xs text-slate-400 hover:text-slate-600 transition-colors">
              Save & Exit (your progress will be lost)
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Fallback (should not happen — navigate happens before render)
  return null;
}
