# US License Practice Tests

A modern web application for practicing US driving license exams — TLC, CDL, Class D, Motorcycle and more.

Built with **Next.js 16**, **TypeScript**, and **Tailwind CSS 4**.

## Features

- **6 test categories**: TLC, CDL General Knowledge, CDL Air Brakes, CDL HazMat, Class D, Motorcycle
- **25 questions per test** with 4 answer options each
- **Instant feedback** — see if your answer is correct immediately after selecting
- **Explanations** for every question
- **Results page** with score percentage, pass/fail indicator, and full answer review
- **Retake tests** to improve your score
- **History tracking** — results saved in localStorage
- **Best score display** on the homepage per category
- **Dark-themed, responsive UI**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with header & footer
│   ├── page.tsx            # Homepage with category cards
│   ├── globals.css         # Global styles & animations
│   ├── quiz/
│   │   └── [categoryId]/
│   │       └── page.tsx    # Quiz page (dynamic route)
│   └── history/
│       └── page.tsx        # Test history page
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── CategoryCard.tsx    # Test category card
│   ├── QuizRunner.tsx      # Quiz state management
│   ├── QuizQuestion.tsx    # Question display with answer feedback
│   ├── QuizResults.tsx     # Results summary & review
│   └── ProgressBar.tsx     # Quiz progress indicator
├── data/
│   ├── categories.ts       # Test category definitions
│   └── questions/          # Question banks per category
│       ├── index.ts
│       ├── tlc.ts
│       ├── cdl-general.ts
│       ├── cdl-air-brakes.ts
│       ├── cdl-hazmat.ts
│       ├── class-d.ts
│       └── motorcycle.ts
└── lib/
    ├── types.ts            # TypeScript interfaces
    └── storage.ts          # localStorage persistence
```

## Disclaimer

Questions are for **practice purposes only** and may not reflect the actual exam content. Always refer to your state's official DMV/TLC resources for the most accurate and up-to-date information.
