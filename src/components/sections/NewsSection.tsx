import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

const perspectives = [
  {
    number: "01",
    category: "Security Engineering",
    title: "Engineering Zero-Trust APIs for High-Throughput FinTech & SaaS Platforms",
    summary: "Identity boundaries, least-privilege access, and resilient request controls are foundational to APIs that serve sensitive workflows at scale.",
  },
  {
    number: "02",
    category: "AI & Automation",
    title: "Practical Enterprise AI: Moving Beyond Chatbots to Deterministic Workflow Automation",
    summary: "Reliable enterprise automation starts with bounded tasks, observable decisions, and human oversight where the workflow requires it.",
  },
  {
    number: "03",
    category: "Infrastructure",
    title: "Lessons from Scaling 220K+ User Ecosystems: Designing Resilient Infrastructure Under Load",
    summary: "Traffic growth calls for measured capacity planning, clear failure boundaries, and operational visibility across critical services.",
  },
];

export function NewsSection() {

  return (
    <section className="news-section" aria-labelledby="news-title">
      <Reveal>
        <div className="news-heading">
          <div>
            <p className="eyebrow">2026 Technical Perspectives</p>
            <h2 id="news-title">Engineering questions worth working through.</h2>
          </div>
          <Link className="news-heading-note" href="/insights">Explore All Articles <span aria-hidden="true">↗</span></Link>
        </div>
      </Reveal>

      <div className="news-list">
        {perspectives.map((perspective, index) => (
          <Reveal key={perspective.number} delay={index * 0.07}>
            <article className="news-item">
              <div className="news-content">
                <p className="news-category"><span>{perspective.number}</span>{perspective.category}</p>
                <h3>{perspective.title}</h3>
                <p>{perspective.summary}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="news-footer">
        <Link href="/contact">Discuss an engineering priority <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
