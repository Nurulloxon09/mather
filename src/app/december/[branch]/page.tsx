import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BranchView } from "@/components/december/BranchView";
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
  if (!decemberBranch(branch)) notFound();
  return <BranchView slug={branch} />;
}
