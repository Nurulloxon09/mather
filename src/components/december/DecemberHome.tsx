"use client";

import { useRouter } from "next/navigation";
import { FolderOpen } from "lucide-react";
import { AppHeader, PAGE } from "../AppHeader";
import { Card3D } from "../ui/animated-3d-card";
import { DECEMBER, branchCount, papersOf, questionCount } from "@/data/december";

const CARD_FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bb-blue";

export function DecemberHome() {
  const router = useRouter();
  return (
    <div className="min-h-dvh">
      <AppHeader />
      <main className={`${PAGE} space-y-6 py-6 sm:py-10`}>
        <h1 className="text-2xl font-bold">December</h1>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DECEMBER.map((b) => (
            <div key={b.slug} className="[perspective:1200px]">
              <Card3D
                title={b.name}
                description={[papersOf(b).join(", "), questionCount(branchCount(b))].filter(Boolean).join(" · ")}
                icon={<FolderOpen size={28} strokeWidth={1.75} />}
                gradient={b.gradient}
                size="sm"
                variant="premium"
                cta="Open"
                onClick={() => router.push(`/december/${b.slug}`)}
                className={CARD_FOCUS}
              />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
