import Link from "next/link";
import { QuizCategory } from "@/lib/types";

interface CategoryCardProps {
  category: QuizCategory;
  bestScore?: number;
}

export function CategoryCard({ category, bestScore }: CategoryCardProps) {
  return (
    <Link href={`/quiz/${category.id}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl bg-card border border-border p-6 transition-all duration-300 hover:bg-card-hover hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 hover:-translate-y-1">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-5 group-hover:opacity-10 transition-opacity`}
        />
        <div className="relative">
          <div className="flex items-start justify-between mb-4">
            <span className="text-4xl">{category.icon}</span>
            {bestScore !== undefined && (
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  bestScore >= 80
                    ? "bg-success/15 text-success"
                    : bestScore >= 60
                    ? "bg-warning/15 text-warning"
                    : "bg-error/15 text-error"
                }`}
              >
                Best: {bestScore}%
              </span>
            )}
          </div>
          <h3 className="font-bold text-lg mb-2 group-hover:text-accent transition-colors">
            {category.shortName}
          </h3>
          <p className="text-sm text-muted leading-relaxed mb-4">
            {category.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted">
              {category.questionCount} questions
            </span>
            <span className="text-xs font-medium text-accent opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
              Start Test
              <svg
                className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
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
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
