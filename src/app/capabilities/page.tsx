import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = { title: "Capabilities | Spudblocks", description: "Explore AI & Automation, Software Engineering, and Cybersecurity capabilities." };

const capabilities = [
  { id: "ai", title: "AI & Automation", href: "/capabilities/ai-automation", copy: "AI-powered applications, responsible integrations, intelligent workflows, and business process automation." },
  { id: "engineering", title: "Software Engineering", href: "/capabilities/software-engineering", copy: "Custom software, web applications, SaaS platforms, APIs, backend systems, and maintainable architecture." },
  { id: "security", title: "Cybersecurity", href: "/capabilities/cybersecurity", copy: "Application security, secure architecture, security assessments, infrastructure protection, and security engineering." },
];

export default function CapabilitiesPage() {
  return (
    <main>
      <PageHero eyebrow="Capabilities" title="Three pillars. One engineering approach." description="Spudblocks combines AI, software engineering, and security to solve complex technology challenges with clarity and discipline." cta={{ label: "Discuss a Project", href: "/contact" }} />
      <Section>
        <Container>
          <Reveal><SectionHeading eyebrow="What we can engineer" title="Explore our core technology capabilities." /></Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {capabilities.map((item) => (
              <Card key={item.title} className="h-full">
                <h2 className="text-2xl" id={item.id}>{item.title}</h2>
                <p className="mt-4 text-secondary">{item.copy}</p>
                <Link href={item.href} className="mt-7 inline-flex text-sm font-bold text-blue">Explore capability →</Link>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
