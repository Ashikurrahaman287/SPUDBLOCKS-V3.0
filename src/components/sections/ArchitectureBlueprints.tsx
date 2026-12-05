import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

const blueprints = [
  {
    number: "01",
    title: "High-Concurrency Exchange & Community Infrastructure",
    domain: "FinTech / Web3",
    scale: "220K+ active users",
    focus: ["Automated ticker pipelines", "Anti-fraud verification", "High-availability backend architecture"],
  },
  {
    number: "02",
    title: "Multi-Tenant Inventory & Logistics SaaS Engine",
    domain: "E-Commerce & Operations",
    scale: "Multi-tenant systems",
    focus: ["Real-time stock tracking", "Automated SMS/OTP verification", "Ledger reconciliation and due-payment workflows"],
  },
  {
    number: "03",
    title: "Zero-Trust Web Application Hardening & Audit",
    domain: "SaaS & Security",
    scale: "Security architecture",
    focus: ["OWASP vulnerability remediation", "Strict rate-limiting and role-based access control", "Encrypted API gateways"],
  },
];

export function ArchitectureBlueprints({ linkCards = false }: { linkCards?: boolean }) {
  return (
    <section className="blueprints-section" id="architecture" aria-labelledby="blueprints-title">
      <div className="blueprints-heading">
        <div className="section-heading">
          <p className="eyebrow">Selected Work / Architecture</p>
          <h2 id="blueprints-title">Systems engineered for demanding environments.</h2>
          <p>Representative, anonymized architecture blueprints across platforms, operations, and security.</p>
        </div>
        <Link href="/contact" className="blueprints-cta">Request a walkthrough <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="blueprints-list">
        {blueprints.map((blueprint, index) => (
          <Reveal key={blueprint.number} delay={index * 0.06}>
            <article className="blueprint-row">
              <p className="blueprint-number">{blueprint.number}</p>
              <div className="blueprint-main">
                <p className="blueprint-domain">{blueprint.domain} <span>/</span> {blueprint.scale}</p>
                <h3>{blueprint.title}</h3>
                <ul>{blueprint.focus.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              {linkCards ? (
                <Link className="blueprint-mark" href="/architecture" aria-label={`View ${blueprint.title} architecture overview`}>
                  <span aria-hidden="true">↗</span>
                </Link>
              ) : <span className="blueprint-mark" aria-hidden="true">↗</span>}
            </article>
          </Reveal>
        ))}
      </div>
      <p className="blueprints-footnote">Client identities protected under NDA. Full architectural walkthroughs available upon qualified discovery call.</p>
    </section>
  );
}
