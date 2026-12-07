import { Reveal } from "@/components/motion/Reveal";

const principles = [
  {
    number: "01",
    title: "Security-conscious design",
    description: "Consider security requirements early in architecture and technical decisions.",
  },
  {
    number: "02",
    title: "Responsible data handling",
    description: "Treat privacy, information access, and data handling as core design concerns.",
  },
  {
    number: "03",
    title: "Quality & reliability",
    description: "Build and validate systems with attention to dependable operation and maintainability.",
  },
];

export function SecuritySection() {
  return (
    <section className="security-section" aria-labelledby="security-title">
      <div className="security-grid" aria-hidden="true" />
      <div className="security-inner">
        <Reveal>
          <div className="security-heading">
            <p className="eyebrow">Security & reliability</p>
            <h2 id="security-title">Security is not an afterthought. It&apos;s a foundation.</h2>
            <p>
              Security-aware architecture, thoughtful data handling, and
              dependable engineering belong in the conversation from the start.
            </p>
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
      </div>
    </section>
  );
}
