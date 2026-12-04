"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AppHeader, PAGE } from "../AppHeader";
import { decemberBranch, papersOf, questionCount } from "@/data/december";
import { getActive, newPracticeSession, saveSession } from "@/lib/session";

export function BranchView({ slug }: { slug: string }) {
  const router = useRouter();
  const branch = decemberBranch(slug);
  if (!branch) return null;

  const start = (title: string, ids: string[]) => {
    // Same set already in progress: pick up where you left off instead of asking.
    const active = getActive("practice");
    if (active?.mode !== "practice" || active.title !== title) saveSession(newPracticeSession(title, ids));
    router.push("/practice");
  };

  const papers = papersOf(branch);

  return (
    <div className="min-h-dvh">
      <AppHeader />
      <main className={`${PAGE} space-y-8 py-6 sm:py-10`}>
        <div>
          <Link href="/december" className="text-sm text-bb-muted hover:text-bb-ink">
            ← December
          </Link>
          <h1 className="mt-1 text-2xl font-bold">{branch.name}</h1>
        </div>
        {!branch.sets.length && <p className="border-t border-bb-hair py-4 text-sm text-bb-muted">Nothing here yet.</p>}
        {papers.map((paper) => (
          <section key={paper} className="space-y-4">
            <h2 className="text-xl font-bold">{paper}</h2>
            {[...new Set(branch.sets.filter((s) => s.paper === paper).map((s) => s.subject))].map((subject) => (
              <div key={subject}>
                <h3 className="mb-2 font-semibold text-bb-muted">{subject}</h3>
                <ul className="divide-y divide-bb-hair border-y border-bb-hair">
                  {branch.sets
                    .filter((s) => s.paper === paper && s.subject === subject)
                    .map((s) => (
                      <li key={s.slug} className="flex items-center gap-4 py-3">
                        <span className="flex-1">
                          <span className="font-medium">{s.title}</span>
                          <span className="text-sm text-bb-muted"> · {questionCount(s.questions.length)}</span>
                        </span>
                        <button
                          onClick={() => start(`${branch.name} ${paper} · ${s.title}`, s.questions.map((q) => q.id))}
                          className="rounded-full bg-bb-blue px-4 py-1.5 text-sm font-semibold text-white hover:opacity-90"
                        >
                          Start
                        </button>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </main>
    </div>
  );
}
