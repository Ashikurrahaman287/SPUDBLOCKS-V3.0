import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { EngagementModels } from "@/components/sections/EngagementModels";

export const metadata: Metadata = {
  title: "Process | Spudblocks",
  description: "Learn about the proposed engineering process and engagement models at Spudblocks.",
};

export default function ProcessPage() {
  return (
    <main>
      <PageHero
        eyebrow="Process"
        title="A clear path from discovery to delivery."
        description="A structured, adaptable process for understanding goals, designing solutions, engineering carefully, and supporting the agreed deployment."
        cta={{ label: "Start a Project", href: "/contact" }}
      />
      <HowWeWork />
      <EngagementModels />
    </main>
  );
}
