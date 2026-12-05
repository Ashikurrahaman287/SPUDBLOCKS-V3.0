import { Reveal } from "@/components/motion/Reveal";

const models = [
  {
    number: "01",
    title: "Fixed-Scope MVP & Architecture Sprint",
    description: "For startups and new initiatives needing production-grade design, build, and deployment with a clearly defined scope and predictable plan.",
    fit: "Defined outcome",
  },
  {
    number: "02",
    title: "Dedicated Engineering Pods",
    description: "Full-stack, AI, and security engineers working as an extension of your internal product team.",
    fit: "Ongoing product work",
  },
  {
    number: "03",
    title: "Security Audits & Technical Advisory",
    description: "Application testing, infrastructure hardening, architecture reviews, and fractional CTO guidance, scoped to the engagement.",
    fit: "Risk and architecture focus",
  },
];

export function EngagementModels() {
  return (
    <section className="engagement-section" aria-labelledby="engagement-title">
      <div className="section-heading">
        <p className="eyebrow">How We Partner</p>
        <h2 id="engagement-title">Choose the right way to work together.</h2>
      </div>
      <div className="engagement-grid">
        {models.map((model, index) => (
          <Reveal key={model.number} delay={index * 0.08}>
            <article className="engagement-item">
              <p className="engagement-index">{model.number} <span>{model.fit}</span></p>
              <h3>{model.title}</h3>
              <p>{model.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
