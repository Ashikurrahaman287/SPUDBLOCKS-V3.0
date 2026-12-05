import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Counter } from "@/components/motion/Counter";
import { NetworkHeroVisual } from "@/components/sections/NetworkHeroVisual";
import { EvolutionRoadmap } from "@/components/sections/EvolutionRoadmap";
import { Testimonials } from "@/components/sections/Testimonials";
import { SecuritySection } from "@/components/sections/SecuritySection";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { NewsSection } from "@/components/sections/NewsSection";
import { TechStack } from "@/components/sections/TechStack";
import { ArchitectureBlueprints } from "@/components/sections/ArchitectureBlueprints";
import { EngagementModels } from "@/components/sections/EngagementModels";
import { LeadershipSpotlight } from "@/components/sections/LeadershipSpotlight";
import { EnterpriseFAQ } from "@/components/sections/EnterpriseFAQ";
import { PartnerLogos, TrustedByLogos } from "@/components/sections/PartnerLogos";
import { AwardsSection } from "@/components/sections/AwardsSection";

export const metadata: Metadata = {
  title: "Spudblocks | Engineering the Future",
  description: "Spudblocks engineers intelligent software, AI-powered solutions, and secure digital infrastructure.",
};

const capabilities = [
  {
    title: "AI & Automation",
    description: "Practical AI systems and workflow automation designed to improve how organizations operate.",
    href: "/capabilities#ai",
    number: "01",
  },
  {
    title: "Software Engineering",
    description: "Maintainable software, web applications, and scalable digital platforms built for real-world needs.",
    href: "/capabilities#engineering",
    number: "02",
  },
  {
    title: "Cybersecurity",
    description: "Security-focused engineering for applications, infrastructure, and responsible digital operations.",
    href: "/capabilities#security",
    number: "03",
  },
];

const approach = [
  ["Understand", "Clarify the challenge, users, constraints, and desired outcomes."],
  ["Strategize", "Shape an implementation approach around value and maintainability."],
  ["Engineer", "Build reliable systems with disciplined, reusable engineering."],
  ["Secure", "Apply security considerations throughout the delivery process."],
  ["Evolve", "Prepare solutions to adapt, improve, and scale responsibly."],
];

export default function Home() {
  const industries = [
    { title: "Financial Services & FinTech", slug: "fintech" },
    { title: "E-commerce & Retail", slug: "ecommerce" },
    { title: "Healthcare & HealthTech", slug: "healthtech" },
    { title: "Education & EdTech", slug: "edtech" },
    { title: "SaaS & Technology", slug: "saas" },
    { title: "Startups & Emerging Businesses", slug: "startups" },
  ];

  return (
    <main className="overflow-hidden">
      <section className="homepage-hero" aria-labelledby="homepage-hero-title">
        <div className="hero-grid-lines" aria-hidden="true" />
        <div className="hero-atmosphere" aria-hidden="true" />
        <Container className="homepage-hero-inner">
          <div className="hero-copy">
            <p className="hero-eyebrow hero-intro hero-intro-1">INTELLIGENCE. ENGINEERING. SECURITY.</p>
            <h1 id="homepage-hero-title" className="hero-title hero-intro hero-intro-2">
              <span>Engineering the</span>
              <span className="gradient-text">Future.</span>
            </h1>
            <p className="hero-description hero-intro hero-intro-3">
              We engineer intelligent software, AI-powered solutions, and secure digital infrastructure to help businesses move forward.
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

      <section className="homepage-proof" aria-label="Project statistics">
        <Container>
          <div className="proof-grid">
            <Reveal>
              <article className="proof-stat">
                <p><Counter value={100} prefix="$" suffix="M+" /></p>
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

      <TrustedByLogos />

      <section className="homepage-section homepage-section-light" id="capabilities">
        <Container>
          <Reveal>
            <div className="section-heading">
              <p className="eyebrow">Core capabilities</p>
              <h2>Three pillars. One engineering mindset.</h2>
              <p>We connect strategy, implementation, and security across the full lifecycle of a technology solution.</p>
            </div>
          </Reveal>
          <div className="capability-grid">
            {capabilities.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <article className="capability-card">
                  <p className="card-number">{item.number}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <Link href={item.href} className="card-link">Learn more <span aria-hidden="true">↗</span></Link>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <TechStack />

      <ArchitectureBlueprints linkCards />

      <section className="homepage-section homepage-section-white">
        <Container>
          <Reveal>
            <div className="section-heading section-heading-wide">
              <p className="eyebrow">Our approach</p>
              <h2>Engineering through disciplined decisions.</h2>
            </div>
          </Reveal>
          <div className="approach-grid">
            {approach.map(([title, description], index) => (
              <Reveal key={title} delay={index * 0.06}>
                <article className="approach-step">
                  <p>0{index + 1}</p>
                  <h3>{title}</h3>
                  <span>{description}</span>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <SecuritySection />

      <HowWeWork />

      <EngagementModels />

      <section className="homepage-section homepage-section-dark" id="industries">
        <Container>
          <Reveal>
            <div className="industries-layout">
              <div className="section-heading section-heading-dark">
                <p className="eyebrow">Industries</p>
                <h2>Built for technology-driven organizations.</h2>
            </div>
              <p className="industries-description">Our engineering approach applies across digital products and technology environments where reliability, security, and maintainability matter.</p>
            </div>
          </Reveal>
          <div className="industry-list">
            {industries.map((industry, index) => (
              <Reveal key={industry.slug} delay={index * 0.04}>
                <Link className="industry-item" href={`/industries#${industry.slug}`}>
                  <span>0{index + 1}</span>
                  <strong>{industry.title}</strong>
                  <span aria-hidden="true">↗</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <EvolutionRoadmap />

      <AwardsSection />

      <LeadershipSpotlight />

      <Testimonials />

      <NewsSection />

      <EnterpriseFAQ />

      <section className="homepage-cta">
        <div className="cta-grid-lines" aria-hidden="true" />
        <Container className="relative">
          <Reveal>
            <div className="homepage-cta-inner">
              <p className="hero-eyebrow">Build what comes next</p>
              <h2>Have a challenge worth engineering?</h2>
              <p>Let&apos;s explore how technology can move your business forward.</p>
              <Link href="/contact" className="hero-primary-action">Discuss a project <span aria-hidden="true">↗</span></Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
