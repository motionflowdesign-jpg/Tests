"use client";

import { useState } from "react";
import Link from "next/link";
import { getResults, clearResults } from "@/lib/storage";
import { QuizResult } from "@/lib/types";
import { categories } from "@/data/categories";

export default function HistoryPage() {
  const [results, setResults] = useState<QuizResult[]>(() => getResults());
  const [showConfirm, setShowConfirm] = useState(false);

  const handleClear = () => {
    clearResults();
    setResults([]);
    setShowConfirm(false);
  };

  const getCategoryIcon = (categoryId: string) => {
    return categories.find((c) => c.id === categoryId)?.icon ?? "📝";
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return "text-success";
    if (percentage >= 60) return "text-warning";
    return "text-error";
  };

  const getScoreBg = (percentage: number) => {
    if (percentage >= 80) return "bg-success/10";
    if (percentage >= 60) return "bg-warning/10";
    return "bg-error/10";
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8 animate-fade-in">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Test History</h1>
          <p className="text-muted mt-1">
            {results.length === 0
              ? "No tests taken yet"
              : `${results.length} test${results.length === 1 ? "" : "s"} completed`}
          </p>
        </div>
        {results.length > 0 && (
          <div>
            {showConfirm ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleClear}
                  className="text-sm bg-error/15 text-error hover:bg-error/25 px-4 py-2 rounded-lg transition-colors font-medium"
                >
                  Confirm Clear
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="text-sm bg-card border border-border hover:bg-card-hover px-4 py-2 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowConfirm(true)}
                className="text-sm text-muted hover:text-error transition-colors flex items-center gap-1.5"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                  />
                </svg>
                Clear History
              </button>
            )}
          </div>
        )}
      </div>

      {results.length === 0 ? (
        <div className="text-center py-16 animate-fade-in">
          <div className="text-6xl mb-4">📊</div>
          <h2 className="text-xl font-semibold mb-2">No History Yet</h2>
          <p className="text-muted mb-6">
            Take a practice test to see your results here.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Browse Tests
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
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {results.map((result, index) => (
            <div
              key={result.id}
              className="bg-card border border-border rounded-xl p-5 flex items-center gap-4 hover:bg-card-hover transition-colors animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <span className="text-2xl">{getCategoryIcon(result.categoryId)}</span>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold truncate">{result.categoryName}</h3>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${getScoreBg(
                      result.percentage
                    )} ${getScoreColor(result.percentage)}`}
                  >
                    {result.percentage >= 70 ? "PASS" : "FAIL"}
                  </span>
                </div>
                <p className="text-sm text-muted mt-0.5">
                  {formatDate(result.date)} &middot; {result.correctAnswers}/
                  {result.totalQuestions} correct
                </p>
              </div>

              <div className="text-right">
                <div className={`text-2xl font-bold ${getScoreColor(result.percentage)}`}>
                  {result.percentage}%
                </div>
              </div>

              <Link
                href={`/quiz/${result.categoryId}`}
                className="shrink-0 text-accent hover:text-accent-hover transition-colors"
                title="Retake test"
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
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
