import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

const stages = [
  ["Discover & Understand", "We learn about your business, challenges, objectives, and technical requirements before defining the right direction."],
  ["Strategy & Architecture", "We establish the solution strategy, technical architecture, priorities, and implementation roadmap."],
  ["Design & Engineering", "Our focus is on building thoughtful, scalable, and reliable technology solutions aligned with the agreed requirements."],
  ["Testing & Security", "We evaluate functionality, quality, performance, and relevant security considerations before delivery."],
  ["Deployment & Continuous Improvement", "We support deployment and identify opportunities for continued optimization, maintenance, and improvement where included in the engagement."],
];

export function HowWeWork() {
  return (
    <section className="how-work-section" id="process" aria-labelledby="how-work-title">
      <div className="how-work-inner">
        <div className="how-work-copy">
          <Reveal>
            <p className="eyebrow">How We Work</p>
            <h2 id="how-work-title">From ambitious ideas to engineered solutions.</h2>
            <p className="how-work-summary">We follow a structured approach to understand your goals, design the right solution, build with precision, and deliver technology that supports your business.</p>
          </Reveal>

          <div className="how-work-timeline">
            {stages.map(([title, description], index) => (
              <Reveal key={title} delay={index * 0.07}>
                <article className="how-work-step">
                  <div className="how-work-step-icon" aria-hidden="true">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div>
                    <p>STEP {String(index + 1).padStart(2, "0")}</p>
                    <h3>{title}</h3>
                    <span>{description}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="how-work-cta">
              <div>
                <strong>Have a project in mind?</strong>
                <span>Start a focused conversation with our team.</span>
              </div>
              <Link href="/contact">Start a Project <span aria-hidden="true">↗</span></Link>
            </div>
          </Reveal>
        </div>

        <div className="how-work-visual" aria-hidden="true">
          <div className="engineering-plane" />
          {[1, 2, 3, 4, 5].map((step) => (
            <div className={`engineering-panel engineering-panel-${step}`} key={step}>
              <span>{String(step).padStart(2, "0")}</span>
              <i />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
