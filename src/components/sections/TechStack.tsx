"use client";

import Link from "next/link";
import { useState } from "react";
import {
  siNextdotjs,
  siPostgresql,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons";

type TechnologyMark = {
  title: string;
  hex: string;
  path: string;
};

type Technology = {
  name: string;
  mark?: TechnologyMark;
};

type TechnologyDomain = {
  id: string;
  title: string;
  description: string;
  focusAreas: string[];
  technologies: Technology[];
};

const domains: TechnologyDomain[] = [
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence & Machine Learning",
    description:
      "Building intelligent systems that help businesses automate processes, unlock insights, and create more capable digital experiences.",
    focusAreas: ["AI-powered applications", "Intelligent workflows", "AI integrations"],
    technologies: [],
  },
  {
    id: "software-engineering",
    title: "Software Engineering",
    description:
      "Engineering modern web applications, scalable software platforms, APIs, and digital products designed around business requirements.",
    focusAreas: ["Web applications", "SaaS platforms", "APIs & backend systems"],
    technologies: [
      { name: "React", mark: siReact },
      { name: "Next.js", mark: siNextdotjs },
      { name: "TypeScript", mark: siTypescript },
      { name: "Tailwind CSS", mark: siTailwindcss },
      { name: "Motion for React" },
    ],
  },
  {
    id: "cloud-infrastructure",
    title: "Cloud & Infrastructure",
    description:
      "Designing and managing reliable infrastructure that supports modern applications, business operations, and growing digital platforms.",
    focusAreas: ["Reliable infrastructure", "Modern applications", "Growing digital platforms"],
    technologies: [{ name: "Vercel", mark: siVercel }],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description:
      "Integrating security-focused engineering practices to help protect applications, infrastructure, information, and digital operations.",
    focusAreas: ["Application security", "Secure architecture", "Security assessments"],
    technologies: [],
  },
  {
    id: "blockchain-web3",
    title: "Blockchain & Web3",
    description:
      "Developing blockchain-powered applications, smart contracts, and Web3 infrastructure for emerging digital economies.",
    focusAreas: ["Blockchain applications", "Smart contracts", "Web3 infrastructure"],
    technologies: [],
  },
  {
    id: "data-database-engineering",
    title: "Data & Database Engineering",
    description:
      "Building reliable data foundations that support modern applications, intelligent systems, analytics, and business operations.",
    focusAreas: ["Data foundations", "Analytics", "Business operations"],
    technologies: [
      { name: "PostgreSQL", mark: siPostgresql },
      { name: "Supabase", mark: siSupabase },
    ],
  },
  {
    id: "automation-integrations",
    title: "Automation & Integrations",
    description:
      "Connecting systems and automating repetitive workflows to improve operational efficiency and reduce manual processes.",
    focusAreas: ["Workflow automation", "System integrations", "Operational efficiency"],
    technologies: [],
  },
  {
    id: "product-design-quality",
    title: "Product Design & Quality Engineering",
    description:
      "Combining thoughtful product design, modern interfaces, and rigorous testing to deliver polished and dependable digital experiences.",
    focusAreas: ["Product design", "Modern interfaces", "Quality testing"],
    technologies: [],
  },
];

export function TechStack() {
  const [activeDomainId, setActiveDomainId] = useState("software-engineering");
  const [search, setSearch] = useState("");
  const activeDomain =
    domains.find((domain) => domain.id === activeDomainId) ?? domains[1];
  const activeDomainIndex = domains.findIndex((domain) => domain.id === activeDomain.id);
  const normalizedSearch = search.trim().toLowerCase();
  const visibleFocusAreas = activeDomain.focusAreas.filter((focusArea) =>
    focusArea.toLowerCase().includes(normalizedSearch)
  );
  const visibleTechnologies = activeDomain.technologies.filter((technology) =>
    technology.name.toLowerCase().includes(normalizedSearch)
  );

  const selectDomain = (domainId: string) => {
    setActiveDomainId(domainId);
    setSearch("");
  };

  return (
    <section
      className="tech-stack-section tech-expertise"
      id="built-with"
      aria-labelledby="tech-stack-title"
    >
      <header className="tech-expertise-intro">
        <div>
          <p className="tech-expertise-eyebrow">Technology &amp; Expertise</p>
          <h2 id="tech-stack-title">Built on the technologies shaping tomorrow.</h2>
        </div>
        <div className="tech-expertise-description">
          <p>
            We bring together modern technologies, powerful platforms, and proven
            engineering tools to build intelligent software, automate business
            operations, and create secure digital infrastructure.
          </p>
          <p>
            Our technology expertise spans AI, software engineering, cloud
            infrastructure, cybersecurity, blockchain, and data-driven solutions.
          </p>
        </div>
      </header>

      <nav className="tech-domain-nav" aria-label="Technology domains">
        {domains.map((domain, index) => (
          <button
            aria-controls="technology-domain-panel"
            aria-pressed={domain.id === activeDomain.id}
            className={`tech-domain-button${domain.id === activeDomain.id ? " is-active" : ""}`}
            key={domain.id}
            onClick={() => selectDomain(domain.id)}
            type="button"
          >
            <span className="tech-domain-index">0{index + 1}</span>
            <span className="tech-domain-name">{domain.title}</span>
            <span className="tech-domain-arrow" aria-hidden="true">↗</span>
          </button>
        ))}
      </nav>

      <section
        aria-labelledby="technology-domain-title"
        className="tech-domain-panel"
        id="technology-domain-panel"
        aria-live="polite"
      >
        <header className="tech-domain-panel-heading">
          <span className="tech-domain-large-index" aria-hidden="true">
            0{activeDomainIndex + 1}
          </span>
          <div className="tech-domain-copy">
            <p className="tech-domain-kicker">
              Domain 0{activeDomainIndex + 1} <span>/</span> 08
            </p>
            <h3 id="technology-domain-title">{activeDomain.title}</h3>
            <p>{activeDomain.description}</p>
          </div>
          <label className="tech-domain-search">
            <span>Search this domain</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search technologies or focus areas"
            />
          </label>
        </header>

        <div className="tech-domain-content">
          {visibleFocusAreas.length > 0 && (
            <div className="tech-focus-block">
              <h4>Solution focus</h4>
              <ul className="tech-focus-list">
                {visibleFocusAreas.map((focusArea) => (
                  <li key={focusArea}>{focusArea}</li>
                ))}
              </ul>
            </div>
          )}

          {visibleTechnologies.length > 0 && (
            <div className="tech-logo-block">
              <h4>Technologies &amp; platforms</h4>
              <ul className="tech-logo-list">
                {visibleTechnologies.map((technology) => (
                  <li className="tech-logo-item" key={technology.name}>
                    {technology.mark && (
                      <svg
                        aria-hidden="true"
                        className="tech-brand-icon"
                        fill="currentColor"
                        style={{ color: `#${technology.mark.hex}` }}
                        viewBox="0 0 24 24"
                      >
                        <path d={technology.mark.path} />
                      </svg>
                    )}
                    <span>{technology.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {visibleFocusAreas.length === 0 && visibleTechnologies.length === 0 && (
            <p className="tech-domain-empty" role="status">
              No matches in this domain. Try another search.
            </p>
          )}
        </div>
      </section>

      <footer className="tech-expertise-footer">
        <div>
          <p className="tech-expertise-footer-title">
            The right technology. The right architecture. Engineered for what comes next.
          </p>
          <p className="tech-expertise-footer-copy">
            From intelligent automation to secure digital infrastructure, we bring the
            engineering capabilities needed to turn complex challenges into practical
            technology solutions.
          </p>
        </div>
        <Link href="/capabilities" className="tech-expertise-cta">
          Explore Our Capabilities <span aria-hidden="true">↗</span>
        </Link>
      </footer>
    </section>
  );
}
