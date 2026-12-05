import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motionPresets } from "@/components/motion/presets";

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={motionPresets.reveal}>
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
    </MotionConfig>
  );
}
