export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface QuizCategory {
  id: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  color: string;
  questionCount: number;
}

export interface QuizResult {
  id: string;
  categoryId: string;
  categoryName: string;
  totalQuestions: number;
  correctAnswers: number;
  percentage: number;
  date: string;
  answers: { questionId: number; selectedAnswer: number; correct: boolean }[];
}
