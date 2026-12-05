import { Reveal } from "@/components/motion/Reveal";

const principles = [
  {
    number: "01",
    title: "Secure Engineering",
    description: "Security considerations integrated into software architecture, development, and delivery.",
  },
  {
    number: "02",
    title: "Data Protection",
    description: "Responsible handling of information, access controls, and privacy-conscious system design.",
  },
  {
    number: "03",
    title: "Infrastructure Security",
    description: "Focus on protecting applications, infrastructure, and digital systems through appropriate security practices.",
  },
];

const standards = [
  {
    title: "OWASP Top 10 Hardened",
    description: "Proactive vulnerability scanning and secure software development practices.",
  },
  {
    title: "SOC 2 & ISO 27001 Aligned",
    description: "Control design informed by audit-ready access, logging, and infrastructure hygiene.",
  },
  {
    title: "GDPR & Data Privacy First",
    description: "Privacy-conscious design with data minimization and encryption considerations.",
  },
  {
    title: "100% Client IP Ownership",
    description: "Repository, infrastructure, and intellectual-property transfer terms are defined in the engagement agreement.",
  },
];

export function SecuritySection() {
  return (
    <section className="security-section" aria-labelledby="security-title">
      <div className="security-grid" aria-hidden="true" />
      <div className="security-inner">
        <Reveal>
          <div className="security-heading">
            <p className="eyebrow">Security & Engineering Responsibility</p>
            <h2 id="security-title">Security is engineered into everything we build.</h2>
            <p>We prioritize secure engineering practices, responsible data handling, and protection-focused architecture throughout the technology we develop.</p>
          </div>
        </Reveal>
        <div className="security-principles">
          {principles.map((principle, index) => (
            <Reveal key={principle.number} delay={index * 0.08}>
              <article className="security-principle">
                <div className="security-crest" aria-hidden="true">
                  <span>{principle.number}</span>
                </div>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="security-standards" aria-label="Security and governance commitments">
          {standards.map((standard, index) => (
            <Reveal key={standard.title} delay={index * 0.06}>
              <article className="security-standard">
                <span>0{index + 1}</span>
                <h3>{standard.title}</h3>
                <p>{standard.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="security-standards-note">These describe engineering practices and alignment goals, not third-party certification or audit status.</p>
      </div>
    </section>
  );
}
