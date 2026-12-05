import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import { EvolutionRoadmap } from "@/components/sections/EvolutionRoadmap";
import { LeadershipSpotlight } from "@/components/sections/LeadershipSpotlight";

export const metadata: Metadata = {
  title: "About Spudblocks",
  description: "Learn about Spudblocks, its mission, vision, purpose, and engineering philosophy.",
};

const values = [
  ["Innovation", "Explore better approaches and apply technology to solve real problems."],
  ["Engineering Excellence", "Build reliable, maintainable, thoughtfully engineered solutions."],
  ["Security by Design", "Treat security as a fundamental engineering responsibility."],
  ["Integrity", "Communicate honestly and deliver responsibly."],
  ["Continuous Learning", "Adapt to emerging technologies and improve continuously."],
  ["Global Mindset", "Build for international standards and diverse users."],
];

export default function AboutPage() {
  return (
    <main>
      <PageHero eyebrow="About Spudblocks" title="Intelligence, engineering, and security." description="Spudblocks is a global technology company focused on engineering intelligent software, AI-powered solutions, and secure digital infrastructure." cta={{ label: "Start a Project", href: "/contact" }} />
      <Section>
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Identity" title="A clear mission. A future-focused mindset." />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <Card><p className="eyebrow">Mission</p><p className="mt-4 text-secondary">To engineer intelligent, reliable, and secure technology that enables businesses to solve meaningful problems and move forward with confidence.</p></Card>
            <Card><p className="eyebrow">Vision</p><p className="mt-4 text-secondary">To become a globally trusted technology company shaping the future through intelligent engineering, software innovation, and security.</p></Card>
            <Card><p className="eyebrow">Purpose</p><p className="mt-4 text-secondary">To turn complex challenges into practical technology solutions and help build a smarter, more secure digital future.</p></Card>
          </div>
        </Container>
      </Section>
      <Section className="bg-light">
        <Container>
          <Reveal><SectionHeading eyebrow="Core values" title="Principles behind every engineering decision." /></Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {values.map(([title, description]) => (
              <Card key={title}><h3 className="text-xl">{title}</h3><p className="mt-3 text-sm text-secondary">{description}</p></Card>
            ))}
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Global presence" title="Headquartered in Dhaka. Built for global collaboration." description="Spudblocks is based in Aftabnagar, Dhaka, Bangladesh, and works with organizations across international markets." />
          </Reveal>
        </Container>
      </Section>
      <EvolutionRoadmap />
      <LeadershipSpotlight />
    </main>
  );
}
