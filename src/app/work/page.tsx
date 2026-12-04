import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Work | Spudblocks", description: "Approved project work and case studies from Spudblocks." };

export default function WorkPage() {
  return (
    <main>
      <PageHero eyebrow="Our Work" title="Engineering outcomes, not invented stories." description="This portfolio will feature approved projects and verified outcomes. No fictional work is published." cta={{ label: "Talk About a Project", href: "/contact" }} />
      <Section><Container>
        <div className="rounded-3xl border border-border bg-light p-8 text-center md:p-12">
          <p className="eyebrow">Portfolio</p>
          <h2 className="mt-4">Approved case studies are coming soon.</h2>
          <p className="mx-auto mt-4 max-w-xl text-secondary">Verified projects will include the challenge, solution, engineering approach, technologies, and approved outcomes.</p>
          <Link href="/contact" className="mt-8 inline-flex h-12 items-center rounded-xl bg-navy px-5 text-sm font-bold text-white">Discuss a project</Link>
        </div>
      </Container></Section>
    </main>
  );
}
