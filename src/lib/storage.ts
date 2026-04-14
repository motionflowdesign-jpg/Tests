"use client";

import { QuizResult } from "./types";

const STORAGE_KEY = "us_license_quiz_results";

export function getResults(): QuizResult[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveResult(result: QuizResult): void {
  const results = getResults();
  results.unshift(result);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
}

export function clearResults(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function getResultsByCategory(categoryId: string): QuizResult[] {
  return getResults().filter((r) => r.categoryId === categoryId);
}
