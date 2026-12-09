import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Privacy Policy | Spudblocks",
  description: "How Spudblocks handles information submitted through its project inquiry form.",
};

export default function PrivacyPolicyPage() {
  return (
    <main>
      <PageHero
        eyebrow="Privacy"
        title="Privacy Policy"
        description="This notice describes information submitted through the Spudblocks project inquiry form."
      />
      <Section>
        <Container>
          <article className="mx-auto max-w-3xl space-y-8 text-secondary">
            <section>
              <h2 className="text-navy">Information submitted</h2>
              <p className="mt-3">The project inquiry form asks for your name, email address, project type, and message. Company name and budget range are optional.</p>
            </section>
            <section>
              <h2 className="text-navy">How it is used</h2>
              <p className="mt-3">Submitted details are sent to the site contact endpoint and, when service configuration is available, stored in the Spudblocks contact-inquiry system so the team can respond to your request and assess the proposed work.</p>
            </section>
            <section>
              <h2 className="text-navy">Storage and retention</h2>
              <p className="mt-3">The inquiry system uses Supabase for database storage. A fixed retention period is not published here. For a request about information you submitted, contact <a className="font-semibold text-blue" href="mailto:business@spudblocks.com">business@spudblocks.com</a>.</p>
            </section>
            <section>
              <h2 className="text-navy">Scope of this notice</h2>
              <p className="mt-3">This page covers project inquiry form data only. Hosting, network delivery, and platform providers may process technical information needed to operate the site under their applicable terms. This notice does not make claims about certifications or regulatory approvals.</p>
            </section>
            <p className="border-t border-border pt-5 text-sm">For questions or requests relating to this notice, email business@spudblocks.com.</p>
            <a href="https://techbehemoths.com/company/spudblocks" target="_blank" rel="noopener" data-techbehemoths-verification>Verified on TechBehemoths</a>
          </article>
        </Container>
      </Section>
    </main>
  );
}
