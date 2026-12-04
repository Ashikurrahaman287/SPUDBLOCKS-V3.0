import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = { title: "Cybersecurity | Spudblocks", description: "Security-focused engineering and application security." };

export default function CybersecurityPage() {
  return (
    <main>
      <PageHero eyebrow="Cybersecurity" title="Build security into the engineering process." description="Apply security principles across applications, infrastructure, architecture, and responsible digital operations." cta={{ label: "Discuss a Security Need", href: "/contact" }} />
      <Section><Container>
        <SectionHeading eyebrow="Overview" title="Security is a continuous engineering responsibility." description="Security considerations should inform requirements, architecture, implementation, testing, deployment, and maintenance." />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {["Application security", "Secure software architecture", "Security assessments", "Infrastructure security", "Vulnerability assessment", "Security engineering"].map((item) => <Card key={item}><h3 className="text-xl">{item}</h3></Card>)}
        </div>
        <Link href="/contact" className="mt-10 inline-flex h-13 items-center rounded-xl bg-blue px-6 text-sm font-bold text-white">Start a conversation</Link>
      </Container></Section>
    </main>
  );
}
