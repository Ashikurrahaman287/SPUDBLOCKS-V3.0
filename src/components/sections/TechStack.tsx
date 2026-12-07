"use client";

import Link from "next/link";
import { useState } from "react";

type TechnologyCategory = {
  id: string;
  title: string;
  technologies: string[];
};

const categories: TechnologyCategory[] = [
  {
    id: "ai-machine-learning",
    title: "AI & Machine Learning",
    technologies: [
      "OpenAI",
      "Anthropic Claude",
      "Google Gemini",
      "Hugging Face",
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Vector Databases",
      "Retrieval-Augmented Generation (RAG)",
      "AI Agents",
      "Agentic Workflows",
      "Natural Language Processing",
      "Computer Vision",
      "Model Fine-tuning",
    ],
  },
  {
    id: "software-engineering",
    title: "Software Engineering",
    technologies: [
      "React",
      "Next.js",
      "Vue.js",
      "Nuxt.js",
      "Angular",
      "Svelte",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Three.js",
      "GSAP",
      "Motion for React",
      "Node.js",
      "Express.js",
      "NestJS",
      "Python",
      "Django",
      "FastAPI",
      "Go",
      "Java",
      "PHP",
      "Laravel",
      "REST APIs",
      "GraphQL",
      "WebSockets",
      "Microservices",
    ],
  },
  {
    id: "cloud-infrastructure",
    title: "Cloud & Infrastructure",
    technologies: [
      "AWS",
      "Microsoft Azure",
      "Google Cloud Platform",
      "Cloudflare",
      "Vercel",
      "Netlify",
      "DigitalOcean",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Linux",
      "Nginx",
      "CDN",
      "Serverless Architecture",
      "Edge Computing",
      "Infrastructure as Code",
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    technologies: [
      "OWASP",
      "Burp Suite",
      "OWASP ZAP",
      "Nmap",
      "Wireshark",
      "Metasploit",
      "Snyk",
      "Semgrep",
      "Trivy",
      "SonarQube",
      "Cloudflare Security",
      "Web Application Firewall",
      "API Security",
      "Penetration Testing",
      "Vulnerability Assessment",
      "Identity & Access Management",
      "OAuth 2.0",
      "OpenID Connect",
      "Zero Trust Architecture",
      "Security Monitoring",
    ],
  },
  {
    id: "blockchain-web3",
    title: "Blockchain & Web3",
    technologies: [
      "Ethereum",
      "Solana",
      "Polygon",
      "BNB Chain",
      "Arbitrum",
      "Optimism",
      "Base",
      "Avalanche",
      "Bitcoin",
      "Solidity",
      "Rust",
      "Hardhat",
      "Foundry",
      "OpenZeppelin",
      "Ethers.js",
      "Viem",
      "Wagmi",
      "Web3.js",
      "The Graph",
      "Chainlink",
      "IPFS",
      "WalletConnect",
      "Smart Contracts",
      "DeFi Infrastructure",
      "dApp Development",
      "Blockchain Indexing",
    ],
  },
  {
    id: "data-database-engineering",
    title: "Data & Database Engineering",
    technologies: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Supabase",
      "Firebase",
      "SQLite",
      "Elasticsearch",
      "ClickHouse",
      "DynamoDB",
      "Pinecone",
      "Weaviate",
      "Qdrant",
      "Prisma",
      "Drizzle ORM",
      "SQLAlchemy",
      "Data Engineering",
      "Data Analytics",
      "Data Pipelines",
    ],
  },
  {
    id: "automation-integrations",
    title: "Automation & Integrations",
    technologies: [
      "n8n",
      "Zapier",
      "Make",
      "Pipedream",
      "Temporal",
      "Apache Airflow",
      "Webhooks",
      "API Automation",
      "Workflow Orchestration",
      "Telegram Bots",
      "Discord Bots",
      "Python Automation",
      "Browser Automation",
      "Payment Gateway Integration",
      "CRM Integrations",
      "ERP Integrations",
      "Third-party API Integrations",
    ],
  },
  {
    id: "product-design-quality",
    title: "Product Design & Quality Engineering",
    technologies: [
      "Figma",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe After Effects",
      "Framer",
      "Webflow",
      "Rive",
      "Lottie",
      "Blender",
      "Spline",
      "UI/UX Design",
      "Design Systems",
      "Prototyping",
      "Motion Design",
      "Jest",
      "Vitest",
      "Playwright",
      "Cypress",
      "Selenium",
      "Puppeteer",
      "Postman",
      "k6",
      "JMeter",
      "Storybook",
      "Automated Testing",
      "End-to-End Testing",
      "Performance Testing",
      "Quality Assurance",
    ],
  },
];

const websiteStack = new Set([
  "Next.js",
  "React",
  "TypeScript",
  "Motion for React",
  "Vercel",
  "Supabase",
]);

const classifications = [
  {
    title: "Website Stack",
    description: "Verified technologies used to build this website.",
    status: "Published",
  },
  {
    title: "Project Experience",
    description: "Published only when supported by approved project evidence.",
    status: "Awaiting verification",
  },
  {
    title: "Technology Ecosystem",
    description: "Mapped technologies are not presented as proven expertise.",
    status: "Not listed as experience",
  },
];

export function TechStack() {
  const [activeCategoryId, setActiveCategoryId] = useState(categories[1].id);
  const [search, setSearch] = useState("");
  const activeCategory =
    categories.find((category) => category.id === activeCategoryId) ?? categories[1];
  const normalizedSearch = search.trim().toLowerCase();
  const visibleTechnologies = activeCategory.technologies.filter((technology) =>
    technology.toLowerCase().includes(normalizedSearch)
  );

  const selectCategory = (categoryId: string) => {
    setActiveCategoryId(categoryId);
    setSearch("");
  };

  return (
    <section
      className="tech-stack-section"
      id="built-with"
      aria-labelledby="tech-stack-title"
    >
        <header className="tech-stack-heading">
          <p className="eyebrow">Technology & Expertise</p>
          <h2 id="tech-stack-title">Built on the technologies shaping tomorrow.</h2>
          <p>
            An evolving ecosystem of technologies, platforms, and engineering
            tools we use to design, build, secure, and scale digital solutions.
          </p>
        </header>

        <div className="tech-classification-list" aria-label="Technology evidence classifications">
          {classifications.map((classification) => (
            <article className="tech-classification" key={classification.title}>
              <div>
                <h3>{classification.title}</h3>
                <p>{classification.description}</p>
              </div>
              <span>{classification.status}</span>
            </article>
          ))}
        </div>

        <div className="tech-ecosystem-browser">
          <nav className="tech-category-nav" aria-label="Technology categories">
            {categories.map((category, index) => (
              <button
                aria-controls="technology-category-panel"
                aria-pressed={category.id === activeCategory.id}
                className={`tech-category-button${category.id === activeCategory.id ? " is-active" : ""}`}
                key={category.id}
                onClick={() => selectCategory(category.id)}
                type="button"
              >
                <span>0{index + 1}</span>
                {category.title}
              </button>
            ))}
          </nav>

          <section
            aria-labelledby="technology-category-title"
            className="tech-category-panel"
            id="technology-category-panel"
          >
            <div className="tech-category-heading">
              <div>
                <p className="eyebrow">Technology ecosystem</p>
                <h3 id="technology-category-title">{activeCategory.title}</h3>
              </div>
              <label className="tech-search">
                <span>Search this category</span>
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search technologies"
                />
              </label>
            </div>

            {visibleTechnologies.length > 0 ? (
              <ul className="tech-verified-list" aria-live="polite">
                {visibleTechnologies.map((technology) => (
                  <li
                    className={`tech-verified-item${websiteStack.has(technology) ? " is-featured" : ""}`}
                    key={technology}
                  >
                    <h4>{technology}</h4>
                    <span>{websiteStack.has(technology) ? "Website stack" : "Ecosystem"}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="tech-empty-state" role="status">
                {normalizedSearch
                  ? `No technologies in ${activeCategory.title} match “${search.trim()}”.`
                  : `No technologies are currently listed for ${activeCategory.title}.`}
              </p>
            )}

            <p className="tech-evidence-note">
              Website-stack technologies are identified. Other entries map the
              broader technology ecosystem and are not, by themselves, claims
              of verified project experience or expertise.
            </p>
          </section>
        </div>

        <footer className="tech-stack-footer">
          <p>The right technology. The right architecture. Engineered for what comes next.</p>
          <Link href="/capabilities" className="tech-stack-cta">
            Explore Our Capabilities <span aria-hidden="true">↗</span>
          </Link>
        </footer>
    </section>
  );
}
