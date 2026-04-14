import { QuizCategory } from "@/lib/types";

export const categories: QuizCategory[] = [
  {
    id: "tlc",
    name: "TLC (Taxi & Limousine Commission)",
    shortName: "TLC",
    description:
      "Practice test for the NYC Taxi & Limousine Commission license. Covers passenger safety, traffic rules, and TLC regulations.",
    icon: "🚕",
    color: "from-yellow-400 to-amber-500",
    questionCount: 25,
  },
  {
    id: "cdl-general",
    name: "CDL General Knowledge",
    shortName: "CDL General",
    description:
      "Commercial Driver's License general knowledge test. Covers vehicle inspection, basic control, safe driving practices.",
    icon: "🚛",
    color: "from-blue-500 to-indigo-600",
    questionCount: 25,
  },
  {
    id: "cdl-air-brakes",
    name: "CDL Air Brakes",
    shortName: "CDL Air Brakes",
    description:
      "CDL Air Brakes endorsement practice test. Learn about air brake systems, inspection, and emergency procedures.",
    icon: "🔧",
    color: "from-red-500 to-rose-600",
    questionCount: 25,
  },
  {
    id: "cdl-hazmat",
    name: "CDL HazMat",
    shortName: "CDL HazMat",
    description:
      "CDL Hazardous Materials endorsement test. Covers safe transport, labeling, placarding, and emergency response.",
    icon: "☢️",
    color: "from-orange-500 to-red-500",
    questionCount: 25,
  },
  {
    id: "class-d",
    name: "Class D (Standard Driver's License)",
    shortName: "Class D",
    description:
      "Standard passenger vehicle driver's license test. Covers road rules, signs, safe driving practices.",
    icon: "🚗",
    color: "from-green-500 to-emerald-600",
    questionCount: 25,
  },
  {
    id: "motorcycle",
    name: "Motorcycle License (Class M)",
    shortName: "Motorcycle",
    description:
      "Motorcycle license endorsement practice test. Covers riding techniques, safety gear, and traffic laws for motorcyclists.",
    icon: "🏍️",
    color: "from-purple-500 to-violet-600",
    questionCount: 25,
  },
];
