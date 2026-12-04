import type { Question } from "@/lib/types";

export type DecemberBranch = {
  slug: string;
  name: string;
  /** Card colours, so each branch is easy to tell apart. */
  gradient: string;
  questions: Question[];
};

/** December tests, one branch per source. Questions are added as the files come in. */
export const DECEMBER: DecemberBranch[] = [
  { slug: "bluecorn", name: "Bluecorn", gradient: "from-[#3b82f6] via-[#2563eb] to-[#1e3a8a]", questions: [] },
  { slug: "pekin", name: "Pekin", gradient: "from-[#ef4444] via-[#dc2626] to-[#7f1d1d]", questions: [] },
  { slug: "albert", name: "Albert", gradient: "from-[#10b981] via-[#059669] to-[#064e3b]", questions: [] },
];

export const DECEMBER_GRADIENT = "from-[#0ea5e9] via-[#0369a1] to-[#0c4a6e]";

export function decemberBranch(slug: string) {
  return DECEMBER.find((b) => b.slug === slug);
}

export function questionCount(n: number) {
  return n === 0 ? "Nothing here yet" : `${n} question${n === 1 ? "" : "s"}`;
}
