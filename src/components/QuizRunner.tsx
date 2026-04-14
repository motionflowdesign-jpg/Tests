"use client";

import { useState, useCallback, useMemo } from "react";
import { Question, QuizCategory, QuizResult } from "@/lib/types";
import { saveResult } from "@/lib/storage";
import { QuizQuestion } from "./QuizQuestion";
import { QuizResults } from "./QuizResults";
import { ProgressBar } from "./ProgressBar";

interface QuizRunnerProps {
  category: QuizCategory;
  questions: Question[];
}

interface AnswerRecord {
  questionId: number;
  selectedAnswer: number;
  correct: boolean;
}

export function QuizRunner({ category, questions }: QuizRunnerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [savedResult, setSavedResult] = useState<QuizResult | null>(null);

  const currentQuestion = questions[currentIndex];

  const handleAnswer = useCallback(
    (answerIndex: number) => {
      if (selectedAnswer !== null) return;
      setSelectedAnswer(answerIndex);
      setShowResult(true);

      const record: AnswerRecord = {
        questionId: currentQuestion.id,
        selectedAnswer: answerIndex,
        correct: answerIndex === currentQuestion.correctAnswer,
      };
      setAnswers((prev) => [...prev, record]);
    },
    [selectedAnswer, currentQuestion]
  );

  const handleNext = useCallback(() => {
    if (currentIndex + 1 >= questions.length) {
      const newAnswers = [
        ...answers,
      ];
      const correctCount = newAnswers.filter((a) => a.correct).length;
      const percentage = Math.round((correctCount / questions.length) * 100);

      const result: QuizResult = {
        id: `${category.id}-${Date.now()}`,
        categoryId: category.id,
        categoryName: category.shortName,
        totalQuestions: questions.length,
        correctAnswers: correctCount,
        percentage,
        date: new Date().toISOString(),
        answers: newAnswers,
      };

      saveResult(result);
      setSavedResult(result);
      setQuizComplete(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  }, [currentIndex, questions.length, answers, category]);

  const handleRestart = useCallback(() => {
    setCurrentIndex(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setShowResult(false);
    setQuizComplete(false);
    setSavedResult(null);
  }, []);

  const correctSoFar = useMemo(
    () => answers.filter((a) => a.correct).length,
    [answers]
  );

  if (quizComplete && savedResult) {
    return (
      <QuizResults
        result={savedResult}
        questions={questions}
        onRestart={handleRestart}
      />
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-8 animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl">{category.icon}</span>
          <h1 className="text-xl font-bold">{category.shortName} Practice Test</h1>
        </div>
        <ProgressBar
          current={currentIndex + 1}
          total={questions.length}
          correct={correctSoFar}
        />
      </div>

      <QuizQuestion
        key={currentQuestion.id}
        question={currentQuestion}
        questionNumber={currentIndex + 1}
        totalQuestions={questions.length}
        selectedAnswer={selectedAnswer}
        showResult={showResult}
        onAnswer={handleAnswer}
        onNext={handleNext}
        isLast={currentIndex + 1 === questions.length}
      />
    </div>
  );
}
