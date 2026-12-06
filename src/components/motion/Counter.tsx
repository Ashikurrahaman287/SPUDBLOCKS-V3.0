"use client";

import { useEffect, useRef, useState } from "react";
import { motionDuration } from "@/components/motion/presets";

export function Counter({
  value,
  prefix = "",
  suffix = "",
  duration = motionDuration.countMilliseconds,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let frame = 0;
    let resetFrame = 0;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let started = false;
    let prepared = false;
    let intersected = false;

    const start = () => {
      if (started || !prepared || !intersected) return;
      started = true;
      const startTime = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };

      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          intersected = true;
          start();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    resetFrame = requestAnimationFrame(() => {
      setDisplayValue(0);
      prepared = true;
      start();
    });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(resetFrame);
      cancelAnimationFrame(frame);
    };
  }, [duration, value]);

  return (
    <span ref={ref} aria-label={`${prefix}${value}${suffix}`}>
      <span aria-hidden="true">{prefix}{displayValue}{suffix}</span>
    </span>
  );
}
