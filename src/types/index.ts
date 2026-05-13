export interface QuizQuestion {
  id: number;
  category: string;
  question: string;
  options: QuizOption[];
}

export interface QuizOption {
  id: string;
  text: string;
  score: number; // 0-100, higher = safer
}

export interface QuizAnswer {
  questionId: number;
  category: string;
  optionId: string;
  score: number;
}

export interface QuizResult {
  totalScore: number;
  categoryScores: Record<string, number>;
  answers: QuizAnswer[];
  completedAt: string;
  weakAreas: string[];
}

export interface Threat {
  id: string;
  name: string;
  icon: string;
  severity: "Critical" | "High" | "Medium";
  description: string;
  details: string;
  impact: string;
  prevention: string[];
}

export interface Tip {
  id: string;
  category: string;
  title: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Advanced";
}

export interface TipCategory {
  id: string;
  name: string;
  icon: string;
  tips: Tip[];
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  date: string;
  category: "Breaches" | "Malware" | "Privacy" | "Regulations";
  summary: string;
  url: string;
  image: string;
}
