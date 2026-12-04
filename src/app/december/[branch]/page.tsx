import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppHeader, PAGE } from "@/components/AppHeader";
import { DECEMBER, decemberBranch } from "@/data/december";

export function generateStaticParams() {
  return DECEMBER.map((b) => ({ branch: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/december/[branch]">): Promise<Metadata> {
  const { branch } = await params;
  return { title: `${decemberBranch(branch)?.name ?? "December"} · December · Mather` };
}

export default async function Page({ params }: PageProps<"/december/[branch]">) {
  const { branch } = await params;
  const b = decemberBranch(branch);
  if (!b) notFound();
  return (
    <div className="min-h-dvh">
      <AppHeader />
      <main className={`${PAGE} space-y-6 py-6 sm:py-10`}>
        <div>
          <Link href="/december" className="text-sm text-bb-muted hover:text-bb-ink">
            ← December
          </Link>
          <h1 className="mt-1 text-2xl font-bold">{b.name}</h1>
        </div>
        <p className="border-t border-bb-hair py-4 text-sm text-bb-muted">Nothing here yet.</p>
      </main>
    </div>
  );
}
