"use client";

import { useState } from "react";
import { categories } from "@/data/categories";
import { CategoryCard } from "@/components/CategoryCard";
import { getResults } from "@/lib/storage";
import { QuizResult } from "@/lib/types";

function computeBestScores(): Record<string, number> {
  const results = getResults();
  const scores: Record<string, number> = {};
  results.forEach((r: QuizResult) => {
    if (!scores[r.categoryId] || r.percentage > scores[r.categoryId]) {
      scores[r.categoryId] = r.percentage;
    }
  });
  return scores;
}

export default function HomePage() {
  const [bestScores] = useState<Record<string, number>>(computeBestScores);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          US License Practice Tests
        </h1>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          Prepare for your driving license exam with realistic practice tests.
          Choose a category below and start practicing — get instant feedback on
          every question.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((category, index) => (
          <div
            key={category.id}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <CategoryCard
              category={category}
              bestScore={bestScores[category.id]}
            />
          </div>
        ))}
      </div>

      <div className="mt-16 bg-card border border-border rounded-2xl p-8 text-center animate-fade-in">
        <h2 className="text-xl font-bold mb-3">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
          <div>
            <div className="w-12 h-12 bg-accent/15 text-accent rounded-xl flex items-center justify-center text-xl font-bold mx-auto mb-3">
              1
            </div>
            <h3 className="font-semibold mb-1">Choose a Test</h3>
            <p className="text-sm text-muted">
              Select the license category you want to practice for.
            </p>
          </div>
          <div>
            <div className="w-12 h-12 bg-accent/15 text-accent rounded-xl flex items-center justify-center text-xl font-bold mx-auto mb-3">
              2
            </div>
            <h3 className="font-semibold mb-1">Answer Questions</h3>
            <p className="text-sm text-muted">
              Answer each question and get instant feedback with explanations.
            </p>
          </div>
          <div>
            <div className="w-12 h-12 bg-accent/15 text-accent rounded-xl flex items-center justify-center text-xl font-bold mx-auto mb-3">
              3
            </div>
            <h3 className="font-semibold mb-1">Track Progress</h3>
            <p className="text-sm text-muted">
              Review your results and retake tests to improve your score.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
