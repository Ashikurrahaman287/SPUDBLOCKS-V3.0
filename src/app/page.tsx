import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Counter } from "@/components/motion/Counter";
import { NetworkHeroVisual } from "@/components/sections/NetworkHeroVisual";
import { GlobalEcosystem } from "@/components/sections/GlobalEcosystem";
import { SecuritySection } from "@/components/sections/SecuritySection";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { NewsSection, NewsSectionFallback } from "@/components/sections/NewsSection";
import { TechStack } from "@/components/sections/TechStack";
import { EnterpriseFAQ } from "@/components/sections/EnterpriseFAQ";
import { PartnerLogos, TrustedByLogos } from "@/components/sections/PartnerLogos";
import { AwardsSection } from "@/components/sections/AwardsSection";
import { EvolutionRoadmap } from "@/components/sections/EvolutionRoadmap";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "SPUDBLOCKS | Technology, Engineering & Security",
  description:
    "SPUDBLOCKS is a technology company focused on engineering intelligent, secure, and scalable digital solutions.",
  alternates: {
    canonical: "https://spudblocks.com/",
  },
  openGraph: {
    title: "SPUDBLOCKS | Technology, Engineering & Security",
    description:
      "SPUDBLOCKS engineers intelligent software, AI-powered solutions, and secure digital infrastructure.",
    url: "https://spudblocks.com/",
    siteName: "SPUDBLOCKS",
    type: "website",
  },
};

const capabilities = [
  {
    title: "AI & Automation",
    description:
      "Intelligent applications and automation that help organizations make better use of technology.",
    href: "/capabilities/ai-automation",
    number: "01",
  },
  {
    title: "Software Engineering",
    description:
      "Thoughtful software and digital platforms designed around real business needs.",
    href: "/capabilities/software-engineering",
    number: "02",
  },
  {
    title: "Cybersecurity",
    description:
      "Security-conscious engineering for applications, infrastructure, and digital systems.",
    href: "/capabilities/cybersecurity",
    number: "03",
  },
];

const industries = [
  { title: "Financial Services & FinTech", slug: "fintech" },
  { title: "E-commerce & Retail", slug: "ecommerce" },
  { title: "Healthcare & HealthTech", slug: "healthtech" },
  { title: "Education & EdTech", slug: "edtech" },
  { title: "SaaS & Technology", slug: "saas" },
  { title: "Startups & Emerging Businesses", slug: "startups" },
];

export default function Home() {
  return (
    <main>
      <section className="homepage-hero" aria-labelledby="homepage-hero-title">
        <div className="hero-atmosphere" aria-hidden="true" />
        <Container className="homepage-hero-inner">
          <div className="hero-copy">
            <p className="hero-eyebrow hero-intro hero-intro-1">
              SPUDBLOCKS · TECHNOLOGY
            </p>
            <h1 id="homepage-hero-title" className="hero-title hero-intro hero-intro-2">
              <span>Intelligence.</span>{" "}
              <span>Engineering.</span>{" "}
              <span className="gradient-text">Security.</span>
            </h1>
            <p className="hero-tagline hero-intro hero-intro-3">
              Engineering the Future.
            </p>
            <p className="hero-description hero-intro hero-intro-3">
              We engineer intelligent software, AI-powered solutions, and secure
              digital infrastructure to help businesses move forward.
            </p>
            <div className="hero-actions hero-intro hero-intro-4">
              <Link href="/contact" className="hero-primary-action">
                Start a Project
                <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/capabilities" className="hero-secondary-action">
                Explore Our Capabilities
              </Link>
            </div>
          </div>
          <NetworkHeroVisual />
        </Container>
      </section>

      <PartnerLogos />

      <section className="homepage-proof" aria-label="Company statistics">
        <Container>
          <div className="proof-grid">
            <Reveal>
              <article className="proof-stat">
                <p><Counter value={10} prefix="$" suffix="M+" /></p>
                <span>Worth of Project Servers</span>
              </article>
            </Reveal>
            <Reveal delay={0.06}>
              <article className="proof-stat">
                <p><Counter value={15} suffix="M+" /></p>
                <span>Users Maintained</span>
              </article>
            </Reveal>
            <Reveal delay={0.12}>
              <article className="proof-stat">
                <p><Counter value={30} suffix="+" /></p>
                <span>Partnerships</span>
              </article>
            </Reveal>
            <Reveal delay={0.18}>
              <article className="proof-stat">
                <p><Counter value={40} suffix="+" /></p>
                <span>Projects</span>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>

      <EvolutionRoadmap />

      <section className="homepage-section homepage-section-light" id="capabilities">
        <Container>
          <Reveal>
            <div className="section-heading">
              <p className="eyebrow">What we build</p>
              <h2>Technology that moves businesses forward.</h2>
              <p>
                Three connected disciplines bring intelligence, engineering,
                and security into the technology organizations rely on.
              </p>
            </div>
          </Reveal>
          <div className="capability-grid">
            {capabilities.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <article className="capability-card">
                  <p className="card-number">{item.number}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <Link href={item.href} className="card-link">
                    Explore capability <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="homepage-section homepage-section-white" id="featured-work">
        <Container>
          <Reveal>
            <div className="work-panel">
              <div>
                <p className="eyebrow">Featured work</p>
                <h2>Engineering work, presented with evidence.</h2>
                <p>
                  Project stories are published when the scope, client
                  permissions, technologies, and outcomes are approved for
                  sharing.
                </p>
              </div>
              <Link href="/work" className="work-panel-link">
                Explore All Projects <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="homepage-section homepage-section-white" id="industries">
        <Container>
          <Reveal>
            <div className="industries-layout">
              <div className="section-heading section-heading-wide">
                <p className="eyebrow">Industries</p>
                <h2>Technology for complex, changing environments.</h2>
              </div>
              <p className="industries-description">
                These are target sectors, not claims of established client
                experience. Our approach starts with each organization&apos;s
                specific context and needs.
              </p>
            </div>
          </Reveal>
          <div className="industry-list">
            {industries.map((industry, index) => (
              <Reveal key={industry.slug} delay={index * 0.04}>
                <Link
                  className="industry-item"
                  href={`/industries#${industry.slug}`}
                >
                  <span>0{index + 1}</span>
                  <strong>{industry.title}</strong>
                  <span aria-hidden="true">↗</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <HowWeWork />

      <TechStack />

      <SecuritySection />

      <GlobalEcosystem />

      <AwardsSection />

      <TrustedByLogos />

      <Suspense fallback={<NewsSectionFallback />}>
        <NewsSection />
      </Suspense>

      <EnterpriseFAQ />

      <section className="homepage-cta">
        <div className="cta-grid-lines" aria-hidden="true" />
        <Container className="relative">
          <Reveal>
            <div className="homepage-cta-inner">
              <p className="hero-eyebrow">Build what comes next</p>
              <h2>Have an ambitious idea? Let&apos;s engineer it.</h2>
              <p>
                Whether you&apos;re building a new product, scaling an existing
                platform, or exploring a partnership, let&apos;s start with a
                conversation.
              </p>
              <div className="homepage-cta-actions">
                <Link href="/contact" className="hero-primary-action">
                  Start a Project <span aria-hidden="true">↗</span>
                </Link>
                <Link href="/contact" className="homepage-cta-secondary">
                  Discuss a Partnership
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
