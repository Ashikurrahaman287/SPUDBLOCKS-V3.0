import Image from "next/image";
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
import { AwardsSection } from "@/components/sections/AwardsSection";
import { getMediumArticles } from "@/lib/medium";

export const metadata: Metadata = {
  title: "Spudblocks | Engineering the Future",
  description: "Spudblocks engineers intelligent software, AI-powered solutions, and secure digital infrastructure.",
};

const capabilities = [
  {
    title: "AI & Automation",
    description: "Practical AI systems and workflow automation designed to improve how organizations operate.",
    href: "/capabilities/ai-automation",
    number: "01",
  },
  {
    title: "Software Engineering",
    description: "Maintainable software, web applications, and scalable digital platforms built for real-world needs.",
    href: "/capabilities/software-engineering",
    number: "02",
  },
  {
    title: "Cybersecurity",
    description: "Security-focused engineering for applications, infrastructure, and responsible digital operations.",
    href: "/capabilities/cybersecurity",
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

export default async function Home() {
  const partners = [
  { name: "MEXC", src: "/partner-assets/mexc-logo-png-svg-vector.webp" },
  { name: "Bybit", src: "/partner-assets/Bybit-logo_(cropped).png" },
  { name: "BigONE", src: "/partner-assets/bigone_logo-freelogovectors.net_.png" },
  { name: "Tapbit", src: "/partner-assets/Tapbit-Logo-1.png" },
];

const trustedPartners = [
  "1.png", "2.png", "3.webp", "4.webp", "5.png",
  "6.webp", "7.png", "8.svg", "9.svg",
];

  const mediumArticles = await getMediumArticles(6);

const industries = [
    "Financial Services & FinTech",
    "E-commerce & Retail",
    "Healthcare & HealthTech",
    "Education & EdTech",
    "SaaS & Technology",
    "Startups & Emerging Businesses",
  ];

  return (
    <main className="overflow-hidden">
      <section className="homepage-hero" aria-labelledby="homepage-hero-title">
        <div className="hero-grid-lines" aria-hidden="true" />
        <div className="hero-atmosphere" aria-hidden="true" />
        <Container className="homepage-hero-inner">
          <div className="hero-copy">
            <p className="hero-eyebrow">INTELLIGENCE. ENGINEERING. SECURITY.</p>
            <h1 id="homepage-hero-title" className="hero-title">
              <span>Engineering the</span>
              <span className="gradient-text">Future.</span>
            </h1>
            <p className="hero-description">
              We engineer intelligent software, AI-powered solutions, and secure digital infrastructure to help businesses move forward.
            </p>
            <div className="hero-actions">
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

      <section className="partner-strip" aria-label="Partners">
        <Container>
          <div className="partner-strip-inner">
            <p className="partner-label">Partners</p>
            <div className="partner-list">
              {partners.map((partner) => (
                <div className="partner-logo" key={partner.name}>
                  <Image
                    src={partner.src}
                    alt={partner.name}
                    width={180}
                    height={70}
                    sizes="(max-width: 640px) 120px, 160px"
                  />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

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

      <section className="homepage-section homepage-section-light">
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

      <section className="homepage-section homepage-section-dark">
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
              <Reveal key={industry} delay={index * 0.04}>
                <div className="industry-item">
                  <span>0{index + 1}</span>
                  <strong>{industry}</strong>
                  <span aria-hidden="true">↗</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <EvolutionRoadmap />

      <AwardsSection />

      <Testimonials />

      <NewsSection articles={mediumArticles} />

      <section className="trusted-marquee" aria-label="Trusted by">
        <Container>
          <div className="trusted-marquee-heading">
            <p className="eyebrow">Trusted by</p>
          </div>
        </Container>
        <div className="trusted-marquee-window">
          <div className="trusted-marquee-track">
            {[0, 1].map((group) => (
              <div className="trusted-marquee-group" aria-hidden={group === 1} key={group}>
                {trustedPartners.map((fileName, index) => (
                  <div className="trusted-logo" key={`${group}-${fileName}`}>
                    <Image
                      src={`/partner-assets/trusted-by/${fileName}`}
                      alt={group === 0 ? `Trusted partner ${index + 1}` : ""}
                      width={180}
                      height={90}
                      sizes="(max-width: 640px) 130px, 170px"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="homepage-section homepage-section-white">
        <Container>
          <Reveal>
            <div className="work-panel">
              <div>
                <p className="eyebrow">Selected work</p>
                <h2>Verified work will be featured here.</h2>
                <p>We do not publish fictional projects or unsupported outcomes. Approved case studies will appear when available.</p>
              </div>
              <Link href="/contact" className="work-panel-link">Start a conversation <span aria-hidden="true">↗</span></Link>
            </div>
          </Reveal>
        </Container>
      </section>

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
