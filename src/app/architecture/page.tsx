import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ArchitectureBlueprints } from "@/components/sections/ArchitectureBlueprints";

export const metadata: Metadata = {
  title: "Architecture | Spudblocks",
  description: "Explore anonymized software, platform, and security architecture blueprints from Spudblocks.",
};

export default function ArchitecturePage() {
  return (
    <main>
      <PageHero
        eyebrow="Architecture"
        title="Systems designed around real constraints."
        description="Explore anonymized architecture examples spanning high-concurrency infrastructure, operations SaaS, and application security."
        cta={{ label: "Discuss an Architecture Review", href: "/contact" }}
      />
      <ArchitectureBlueprints />
    </main>
  );
}
