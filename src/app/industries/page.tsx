import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = { title: "Industries | Spudblocks", description: "Proposed technology sectors and engineering contexts for Spudblocks." };

export default function IndustriesPage() {
  const industries = [
    { id: "fintech", title: "Financial Services & FinTech" },
    { id: "ecommerce", title: "E-commerce & Retail" },
    { id: "healthtech", title: "Healthcare & HealthTech" },
    { id: "edtech", title: "Education & EdTech" },
    { id: "saas", title: "SaaS & Technology" },
    { id: "startups", title: "Startups & Emerging Businesses" },
  ];
  return (
    <main>
      <PageHero eyebrow="Industries" title="Technology across changing business environments." description="These are proposed areas of interest, not statements of verified industry experience or existing clients." cta={{ label: "Discuss Your Challenge", href: "/contact" }} />
      <Section><Container>
        <p className="max-w-3xl text-secondary">Spudblocks approaches each sector through the specific problem, user, operational constraint, and engineering requirements rather than treating industry categories as interchangeable.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => <Card key={industry.id}><h2 className="text-xl" id={industry.id}>{industry.title}</h2><p className="mt-3 text-sm text-secondary">Potential technology context — verified sector experience may be added separately.</p></Card>)}
        </div>
      </Container></Section>
    </main>
  );
}
