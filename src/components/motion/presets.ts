export const motionDuration = {
  fast: 0.18,
  standard: 0.32,
  reveal: 0.48,
  hero: 0.72,
  countMilliseconds: 1600,
} as const;

export const motionEasing = {
  enter: [0.16, 1, 0.3, 1],
  standard: [0.22, 1, 0.36, 1],
} as const;

export const motionPresets = {
  reveal: { duration: motionDuration.reveal, ease: motionEasing.enter },
  hero: { duration: motionDuration.hero, ease: motionEasing.enter },
  hover: { duration: motionDuration.fast, ease: motionEasing.standard },
} as const;

export const revealVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};
