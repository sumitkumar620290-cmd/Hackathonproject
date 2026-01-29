
export enum Difficulty {
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard'
}

export interface Question {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface QuizResult {
  score: number;
  total: number;
  percentage: number;
  nextRecommendedDifficulty: Difficulty;
  feedback: string;
}

export interface RevisionScheduleItem {
  day: string;
  topic: string;
  activity: string;
  timeEstimate: string;
}

export interface QuizSession {
  topic: string;
  difficulty: Difficulty;
  questions: Question[];
  currentQuestionIndex: number;
  userAnswers: number[];
  isComplete: boolean;
}
