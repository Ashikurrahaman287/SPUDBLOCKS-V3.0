import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = { title: "Careers | Spudblocks", description: "Explore careers and opportunities at Spudblocks." };

export default function CareersPage() {
  return (
    <main>
      <PageHero eyebrow="Careers" title="Build the future with engineering discipline." description="Learn about the principles that shape how Spudblocks approaches work, learning, collaboration, and technology." cta={{ label: "General Contact", href: "/contact" }} />
      <Section><Container>
        <div className="grid gap-5 md:grid-cols-3">
          {["Engineering Excellence", "Continuous Learning", "Security by Design"].map((value) => <Card key={value}><h2 className="text-xl">{value}</h2><p className="mt-3 text-sm text-secondary">A core principle for responsible technology work.</p></Card>)}
        </div>
        <div className="mt-10 rounded-3xl border border-border bg-light p-8">
          <p className="eyebrow">Open positions</p>
          <h2 className="mt-4">There are no verified open positions to publish.</h2>
          <p className="mt-4 max-w-xl text-secondary">We do not publish speculative vacancies. Use the approved general contact route if you would like to connect.</p>
          <Link href="/contact" className="mt-7 inline-flex h-12 items-center rounded-xl bg-navy px-5 text-sm font-bold text-white">Contact Spudblocks</Link>
        </div>
      </Container></Section>
    </main>
  );
}
