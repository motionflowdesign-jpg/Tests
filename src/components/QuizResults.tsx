"use client";

import Link from "next/link";
import { Question, QuizResult } from "@/lib/types";

interface QuizResultsProps {
  result: QuizResult;
  questions: Question[];
  onRestart: () => void;
}

export function QuizResults({ result, questions, onRestart }: QuizResultsProps) {
  const isPassing = result.percentage >= 70;

  const getScoreColor = () => {
    if (result.percentage >= 80) return "text-success";
    if (result.percentage >= 60) return "text-warning";
    return "text-error";
  };

  const getScoreGradient = () => {
    if (result.percentage >= 80) return "from-success/20 to-success/5";
    if (result.percentage >= 60) return "from-warning/20 to-warning/5";
    return "from-error/20 to-error/5";
  };

  const getCircleColor = () => {
    if (result.percentage >= 80) return "#22c55e";
    if (result.percentage >= 60) return "#f59e0b";
    return "#ef4444";
  };

  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (result.percentage / 100) * circumference;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-slide-up">
      <div
        className={`bg-gradient-to-b ${getScoreGradient()} rounded-2xl border border-border p-8 md:p-12 text-center mb-8`}
      >
        <div className="relative w-36 h-36 mx-auto mb-6">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="currentColor"
              className="text-border"
              strokeWidth="8"
            />
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke={getCircleColor()}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-4xl font-bold ${getScoreColor()}`}>
              {result.percentage}%
            </span>
          </div>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold mb-2">
          {isPassing ? "Congratulations! 🎉" : "Keep Practicing! 💪"}
        </h1>
        <p className="text-muted text-lg">
          You got{" "}
          <span className={`font-semibold ${getScoreColor()}`}>
            {result.correctAnswers}
          </span>{" "}
          out of {result.totalQuestions} questions correct
        </p>

        {isPassing ? (
          <p className="mt-3 text-sm text-success">
            You passed! A score of 70% or above is typically needed.
          </p>
        ) : (
          <p className="mt-3 text-sm text-error">
            A score of 70% is typically required to pass. Review the questions below and try again.
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-10">
        <button
          onClick={onRestart}
          className="flex-1 bg-accent hover:bg-accent-hover text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182"
            />
          </svg>
          Retake Test
        </button>
        <Link
          href="/"
          className="flex-1 bg-card border border-border hover:bg-card-hover font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
            />
          </svg>
          All Tests
        </Link>
      </div>

      <div>
        <h2 className="text-lg font-bold mb-4">Review Your Answers</h2>
        <div className="space-y-3">
          {questions.map((q, idx) => {
            const answer = result.answers[idx];
            const isCorrect = answer?.correct;

            return (
              <details
                key={q.id}
                className={`group rounded-xl border overflow-hidden transition-colors ${
                  isCorrect
                    ? "border-success/20 bg-success/5"
                    : "border-error/20 bg-error/5"
                }`}
              >
                <summary className="cursor-pointer p-4 flex items-center gap-3 list-none">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                      isCorrect
                        ? "bg-success/20 text-success"
                        : "bg-error/20 text-error"
                    }`}
                  >
                    {isCorrect ? "✓" : "✗"}
                  </span>
                  <span className="flex-1 text-sm font-medium">
                    <span className="text-muted mr-1">Q{idx + 1}.</span>{" "}
                    {q.question}
                  </span>
                  <svg
                    className="w-4 h-4 text-muted transition-transform group-open:rotate-180 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                    />
                  </svg>
                </summary>
                <div className="px-4 pb-4 text-sm">
                  {!isCorrect && (
                    <p className="text-error mb-1">
                      Your answer:{" "}
                      <span className="font-medium">
                        {q.options[answer.selectedAnswer]}
                      </span>
                    </p>
                  )}
                  <p className="text-success">
                    Correct answer:{" "}
                    <span className="font-medium">
                      {q.options[q.correctAnswer]}
                    </span>
                  </p>
                  {q.explanation && (
                    <p className="mt-2 text-muted">{q.explanation}</p>
                  )}
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </div>
  );
}
