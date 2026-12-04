import type { Metadata } from "next";
import { DecemberHome } from "@/components/december/DecemberHome";

export const metadata: Metadata = { title: "December · Mather" };

export default function Page() {
  return <DecemberHome />;
}
