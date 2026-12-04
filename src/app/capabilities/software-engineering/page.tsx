import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = { title: "Software Engineering | Spudblocks", description: "Custom software, web applications, SaaS platforms, and backend engineering." };

export default function SoftwareEngineeringPage() {
  return (
    <main>
      <PageHero eyebrow="Software Engineering" title="Build reliable software for real-world complexity." description="We engineer maintainable applications, backend systems, integrations, and digital platforms with long-term value in mind." cta={{ label: "Discuss a Software Project", href: "/contact" }} />
      <Section><Container>
        <SectionHeading eyebrow="Overview" title="Software designed for clarity, reliability, and change." description="Good engineering balances user needs, operational reality, maintainability, performance, and security." />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {["Custom software development", "Web application development", "SaaS platforms", "Backend engineering", "API development and integration", "Software architecture"].map((item) => <Card key={item}><h3 className="text-xl">{item}</h3></Card>)}
        </div>
        <Link href="/contact" className="mt-10 inline-flex h-13 items-center rounded-xl bg-blue px-6 text-sm font-bold text-white">Start a conversation</Link>
      </Container></Section>
    </main>
  );
}
