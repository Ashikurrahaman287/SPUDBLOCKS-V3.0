import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

export function LeadershipSpotlight() {
  return (
    <section className="leadership-section" aria-labelledby="leadership-title">
      <Reveal>
        <div className="leadership-mark" aria-hidden="true">AR</div>
      </Reveal>
      <Reveal delay={0.08}>
        <div className="leadership-copy">
          <p className="eyebrow">Founder & Engineering Leadership</p>
          <h2 id="leadership-title">Ashikur Rahaman</h2>
          <p className="leadership-role">Founder & CEO</p>
          <p className="leadership-bio">With 7+ years of experience building and scaling high-traffic digital platforms, global exchange ecosystems reaching 220K+ users, and secure enterprise software, Ashikur bridges deep technical execution with strategic business growth.</p>
          <div className="leadership-links">
            <Link href="mailto:ceo@spudblocks.com">Email Ashikur <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
