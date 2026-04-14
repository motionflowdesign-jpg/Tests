"use client";

import { Question } from "@/lib/types";

interface QuizQuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  showResult: boolean;
  onAnswer: (index: number) => void;
  onNext: () => void;
  isLast: boolean;
}

export function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  showResult,
  onAnswer,
  onNext,
  isLast,
}: QuizQuestionProps) {
  const getOptionStyle = (index: number) => {
    if (!showResult) {
      return "border-border bg-card hover:bg-card-hover hover:border-accent/40 cursor-pointer";
    }

    if (index === question.correctAnswer) {
      return "border-success bg-success/10 animate-pulse-success";
    }

    if (index === selectedAnswer && index !== question.correctAnswer) {
      return "border-error bg-error/10 animate-pulse-error";
    }

    return "border-border bg-card opacity-50";
  };

  const getOptionIcon = (index: number) => {
    if (!showResult) return null;

    if (index === question.correctAnswer) {
      return (
        <svg
          className="w-5 h-5 text-success shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      );
    }

    if (index === selectedAnswer && index !== question.correctAnswer) {
      return (
        <svg
          className="w-5 h-5 text-error shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      );
    }

    return null;
  };

  const optionLabels = ["A", "B", "C", "D", "E"];

  return (
    <div className="animate-slide-up">
      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 mb-6">
        <div className="flex items-center gap-2 text-xs text-muted mb-4">
          <span className="bg-accent/15 text-accent font-semibold px-2 py-0.5 rounded">
            Question {questionNumber}
          </span>
          <span>of {totalQuestions}</span>
        </div>
        <h2 className="text-lg md:text-xl font-semibold leading-relaxed">
          {question.question}
        </h2>
      </div>

      <div className="space-y-3 mb-6">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswer(index)}
            disabled={showResult}
            className={`w-full text-left border rounded-xl p-4 md:p-5 flex items-center gap-4 transition-all duration-200 ${getOptionStyle(
              index
            )} disabled:cursor-default`}
          >
            <span
              className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 transition-colors ${
                showResult && index === question.correctAnswer
                  ? "bg-success/20 text-success"
                  : showResult &&
                    index === selectedAnswer &&
                    index !== question.correctAnswer
                  ? "bg-error/20 text-error"
                  : "bg-border text-muted"
              }`}
            >
              {optionLabels[index]}
            </span>
            <span className="flex-1 text-sm md:text-base">{option}</span>
            {getOptionIcon(index)}
          </button>
        ))}
      </div>

      {showResult && (
        <div className="animate-fade-in">
          {question.explanation && (
            <div
              className={`rounded-xl p-4 mb-4 border text-sm leading-relaxed ${
                selectedAnswer === question.correctAnswer
                  ? "bg-success/5 border-success/20 text-success"
                  : "bg-error/5 border-error/20 text-error"
              }`}
            >
              <span className="font-semibold">
                {selectedAnswer === question.correctAnswer
                  ? "✓ Correct! "
                  : "✗ Incorrect. "}
              </span>
              {question.explanation}
            </div>
          )}

          <button
            onClick={onNext}
            className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            {isLast ? "See Results" : "Next Question"}
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
