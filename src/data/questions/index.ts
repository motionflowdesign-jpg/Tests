import { Question } from "@/lib/types";
import { tlcQuestions } from "./tlc";
import { cdlGeneralQuestions } from "./cdl-general";
import { cdlAirBrakesQuestions } from "./cdl-air-brakes";
import { cdlHazmatQuestions } from "./cdl-hazmat";
import { classDQuestions } from "./class-d";
import { motorcycleQuestions } from "./motorcycle";

const questionMap: Record<string, Question[]> = {
  tlc: tlcQuestions,
  "cdl-general": cdlGeneralQuestions,
  "cdl-air-brakes": cdlAirBrakesQuestions,
  "cdl-hazmat": cdlHazmatQuestions,
  "class-d": classDQuestions,
  motorcycle: motorcycleQuestions,
};

export function getQuestions(categoryId: string): Question[] {
  return questionMap[categoryId] ?? [];
}
