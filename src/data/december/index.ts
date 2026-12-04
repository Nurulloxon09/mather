import type { Question } from "@/lib/types";
import { bcRwM1, bcRwM2Easy, bcRwM2Hard } from "./bluecorn-english";
import { bcP2RwM1, bcP2RwM2Easy, bcP2RwM2Hard } from "./bluecorn-english-p2";
import { bcP3RwM1, bcP3RwM2Easy, bcP3RwM2Hard } from "./bluecorn-english-p3";
import { pkBank, pkM1 } from "./pekin-english";
import { pkMathM2Hard } from "./pekin-math";
import { pkScreening1 } from "./pekin-screening";
import { alP1RwM1, alP1RwM2Easy, alP1RwM2Hard } from "./albert-english-p1";
import { alP2RwM1, alP2RwM2Easy, alP2RwM2Hard } from "./albert-english-p2";
import { alP1MathM1, alP1MathM2Easy, alP1MathM2Hard } from "./albert-math-p1";
import { alP2MathM1, alP2MathM2Easy, alP2MathM2Hard } from "./albert-math-p2";

/** One module of a test: a set you can start as practice. */
export type DecemberSet = { slug: string; paper: string; title: string; subject: string; questions: Question[] };

export type DecemberBranch = {
  slug: string;
  name: string;
  /** Card colours, so each branch is easy to tell apart. */
  gradient: string;
  sets: DecemberSet[];
};

/** December tests, one branch per source. Questions are added as the files come in. */
export const DECEMBER: DecemberBranch[] = [
  {
    slug: "bluecorn",
    name: "Bluecorn",
    gradient: "from-[#3b82f6] via-[#2563eb] to-[#1e3a8a]",
    sets: [
      { slug: "p1-rw-m1", paper: "Paper 1", title: "Module 1", subject: "Reading and Writing", questions: bcRwM1 },
      { slug: "p1-rw-m2-easy", paper: "Paper 1", title: "Module 2 · Easy", subject: "Reading and Writing", questions: bcRwM2Easy },
      { slug: "p1-rw-m2-hard", paper: "Paper 1", title: "Module 2 · Hard", subject: "Reading and Writing", questions: bcRwM2Hard },
      { slug: "p2-rw-m1", paper: "Paper 2", title: "Module 1", subject: "Reading and Writing", questions: bcP2RwM1 },
      { slug: "p2-rw-m2-easy", paper: "Paper 2", title: "Module 2 · Easy", subject: "Reading and Writing", questions: bcP2RwM2Easy },
      { slug: "p2-rw-m2-hard", paper: "Paper 2", title: "Module 2 · Hard", subject: "Reading and Writing", questions: bcP2RwM2Hard },
      { slug: "p3-rw-m1", paper: "Paper 3", title: "Module 1", subject: "Reading and Writing", questions: bcP3RwM1 },
      { slug: "p3-rw-m2-easy", paper: "Paper 3", title: "Module 2 · Easy", subject: "Reading and Writing", questions: bcP3RwM2Easy },
      { slug: "p3-rw-m2-hard", paper: "Paper 3", title: "Module 2 · Hard", subject: "Reading and Writing", questions: bcP3RwM2Hard },
    ],
  },
  {
    slug: "pekin",
    name: "Pekin",
    gradient: "from-[#ef4444] via-[#dc2626] to-[#7f1d1d]",
    sets: [
      ...Array.from({ length: Math.ceil(pkScreening1.length / 25) }, (_, i) => ({
        slug: `screening-1-${i + 1}`,
        paper: "筛选题文法部分1dsatleakspekin",
        title: `Set ${i + 1} · Questions ${i * 25 + 1}–${Math.min(i * 25 + 25, pkScreening1.length)}`,
        subject: "Reading and Writing",
        questions: pkScreening1.slice(i * 25, i * 25 + 25),
      })),
      { slug: "math-m2-hard", paper: "Matrh Hard1decdsatleakspekin2", title: "Module 2 · Hard", subject: "Math", questions: pkMathM2Hard },
      ...[0, 26, 52, 78, 104].map((start, i) => ({
        slug: `bank-${i + 1}`,
        paper: "SAT dec2dsatleakspekin3",
        title: `Set ${i + 1} · Questions ${start + 1}–${Math.min(start + 26, pkBank.length)}`,
        subject: "Reading and Writing",
        questions: pkBank.slice(start, start + 26),
      })),
      { slug: "m1", paper: "SAT Reading and Writing Section 1 Module 1 baseline 26 questions", title: "Module 1", subject: "Reading and Writing", questions: pkM1 },
    ],
  },
  {
    slug: "albert",
    name: "Albert",
    gradient: "from-[#10b981] via-[#059669] to-[#064e3b]",
    sets: [
      { slug: "p1-rw-m1", paper: "Paper 1", title: "Module 1", subject: "Reading and Writing", questions: alP1RwM1 },
      { slug: "p1-rw-m2-easy", paper: "Paper 1", title: "Module 2 · Easy", subject: "Reading and Writing", questions: alP1RwM2Easy },
      { slug: "p1-rw-m2-hard", paper: "Paper 1", title: "Module 2 · Hard", subject: "Reading and Writing", questions: alP1RwM2Hard },
      { slug: "p1-math-m1", paper: "Paper 1", title: "Module 1", subject: "Math", questions: alP1MathM1 },
      { slug: "p1-math-m2-easy", paper: "Paper 1", title: "Module 2 · Easy", subject: "Math", questions: alP1MathM2Easy },
      { slug: "p1-math-m2-hard", paper: "Paper 1", title: "Module 2 · Hard", subject: "Math", questions: alP1MathM2Hard },
      { slug: "p2-rw-m1", paper: "Paper 2", title: "Module 1", subject: "Reading and Writing", questions: alP2RwM1 },
      { slug: "p2-rw-m2-easy", paper: "Paper 2", title: "Module 2 · Easy", subject: "Reading and Writing", questions: alP2RwM2Easy },
      { slug: "p2-rw-m2-hard", paper: "Paper 2", title: "Module 2 · Hard", subject: "Reading and Writing", questions: alP2RwM2Hard },
      { slug: "p2-math-m1", paper: "Paper 2", title: "Module 1", subject: "Math", questions: alP2MathM1 },
      { slug: "p2-math-m2-easy", paper: "Paper 2", title: "Module 2 · Easy", subject: "Math", questions: alP2MathM2Easy },
      { slug: "p2-math-m2-hard", paper: "Paper 2", title: "Module 2 · Hard", subject: "Math", questions: alP2MathM2Hard },
    ],
  },
];

export const DECEMBER_GRADIENT = "from-[#0ea5e9] via-[#0369a1] to-[#0c4a6e]";

/** Every December question, so practice sessions can find them in the bank. */
export const DECEMBER_QUESTIONS: Question[] = DECEMBER.flatMap((b) => b.sets.flatMap((s) => s.questions));

export function decemberBranch(slug: string) {
  return DECEMBER.find((b) => b.slug === slug);
}

export function branchCount(b: DecemberBranch) {
  return b.sets.reduce((n, s) => n + s.questions.length, 0);
}

export function papersOf(b: DecemberBranch) {
  return [...new Set(b.sets.map((s) => s.paper))];
}

export function questionCount(n: number) {
  return n === 0 ? "Nothing here yet" : `${n} question${n === 1 ? "" : "s"}`;
}
