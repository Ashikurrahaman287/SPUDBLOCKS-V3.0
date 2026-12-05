"use client";

import { motion, useReducedMotion } from "motion/react";
import { motionPresets } from "@/components/motion/presets";

const milestones = [
  { period: "2018 – 2020", title: "Founded Spudblocks as Content Creation", stage: "Foundation", position: "below" },
  { period: "2020 – 2023", title: "Marketing & SEO", stage: "Market development", position: "above" },
  { period: "2023 – 2025", title: "Web3.0 Agency", stage: "Technology expansion", position: "below" },
  { period: "2025 – Present", title: "SaaS Infrastructure & Security", stage: "Current direction", position: "above" },
];

export function EvolutionRoadmap() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="evolution-section" aria-labelledby="evolution-title">
      <div className="evolution-heading">
        <p className="eyebrow">Our Journey</p>
        <h2 id="evolution-title">Company evolution.</h2>
      </div>

      <div className="evolution-chart">
        <svg className="evolution-chart-line" viewBox="0 0 1000 360" fill="none" aria-hidden="true">
          <path className="evolution-grid-line" d="M40 292H960M40 202H960M40 112H960" />
          <path className="evolution-path-static" d="M70 278L340 112L610 222L930 78" />
          <motion.path
            className="evolution-path-shadow"
            d="M70 278L340 112L610 222L930 78"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            whileInView={prefersReducedMotion ? undefined : { pathLength: 1 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 1.9, ease: motionPresets.reveal.ease }}
          />
          <motion.path
            className="evolution-path"
            d="M70 278L340 112L610 222L930 78"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            whileInView={prefersReducedMotion ? undefined : { pathLength: 1 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 1.9, ease: motionPresets.reveal.ease }}
          />
          <g className="evolution-axis">
            <path d="M40 292V78M40 292H960" />
            <path d="M34 112H46M34 202H46M34 292H46" />
          </g>
        </svg>

        <div className="evolution-milestones">
          {milestones.map((milestone, index) => (
            <motion.article
              className={`evolution-milestone evolution-milestone-${index + 1} evolution-milestone-${milestone.position}`}
              key={milestone.period}
              initial={{ opacity: 1, y: prefersReducedMotion ? 0 : 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ ...motionPresets.reveal, delay: 0.32 + index * 0.38 }}
            >
              <span className="milestone-node" aria-hidden="true" />
              <p className="milestone-period">{milestone.period}</p>
              <h3>{milestone.title}</h3>
              <span className="milestone-stage">{milestone.stage}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
