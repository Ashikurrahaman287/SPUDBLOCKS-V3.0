import type { Metadata } from "next";
import { NewsSection } from "@/components/sections/NewsSection";

export const metadata: Metadata = { title: "Insights | Spudblocks", description: "Technology insights and engineering perspectives from Spudblocks." };

export default function InsightsPage() {
  return (
    <main><NewsSection /></main>
  );
}
