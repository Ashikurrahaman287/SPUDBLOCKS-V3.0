"use client";

import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { motionPresets, revealVariants } from "@/components/motion/presets";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void controls.start("visible");
          observer.disconnect();
        } else {
          controls.set("hidden");
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [controls, prefersReducedMotion]);

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={controls}
      variants={revealVariants}
      transition={{ ...motionPresets.reveal, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
