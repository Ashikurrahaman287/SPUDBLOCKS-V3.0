import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = { title: "AI & Automation | Spudblocks", description: "Intelligent applications and workflow automation by Spudblocks." };

export default function AiAutomationPage() {
  return (
    <main>
      <PageHero eyebrow="AI & Automation" title="Turn intelligent workflows into practical progress." description="Explore AI-powered applications, integrations, automation, and agents with a focus on responsible, useful implementation." cta={{ label: "Discuss an AI Project", href: "/contact" }} />
      <Section><Container>
        <SectionHeading eyebrow="Overview" title="Automation that supports people and operations." description="AI should solve an identified need, fit existing workflows, and remain understandable to the people who rely on it." />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {["AI-powered applications", "Intelligent workflow automation", "AI integrations", "Business process optimization", "AI agents and assistants", "Data-driven systems"].map((item) => <Card key={item}><h3 className="text-xl">{item}</h3></Card>)}
        </div>
        <Link href="/contact" className="mt-10 inline-flex h-13 items-center rounded-xl bg-blue px-6 text-sm font-bold text-white">Start a conversation</Link>
      </Container></Section>
    </main>
  );
}
