import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Insights | Spudblocks", description: "Technology insights and engineering perspectives from Spudblocks." };

export default function InsightsPage() {
  return (
    <main>
      <PageHero eyebrow="Insights" title="Practical thinking for emerging technology." description="A future home for verified technology knowledge, engineering perspectives, and educational articles." cta={{ label: "Explore Capabilities", href: "/capabilities" }} />
      <Section><Container>
        <div className="rounded-3xl border border-border bg-light p-8 text-center md:p-12">
          <p className="eyebrow">Knowledge library</p>
          <h2 className="mt-4">No articles are published yet.</h2>
          <p className="mx-auto mt-4 max-w-xl text-secondary">We publish only accurate, useful, and verified content. Future articles will be reviewed before release.</p>
          <Link href="/contact" className="mt-8 inline-flex h-12 items-center rounded-xl bg-navy px-5 text-sm font-bold text-white">Ask a technology question</Link>
        </div>
      </Container></Section>
    </main>
  );
}
