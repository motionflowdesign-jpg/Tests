"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { categories } from "@/data/categories";
import { getQuestions } from "@/data/questions";
import { QuizRunner } from "@/components/QuizRunner";

export default function QuizPage({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}) {
  const { categoryId } = use(params);
  const category = categories.find((c) => c.id === categoryId);

  if (!category) {
    notFound();
  }

  const questions = getQuestions(categoryId);

  if (questions.length === 0) {
    notFound();
  }

  return <QuizRunner category={category} questions={questions} />;
}
