import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Spudblocks",
  description: "Start a project conversation with Spudblocks.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHero eyebrow="Contact" title="Let's build what's next." description="Have a technology challenge or an idea worth building? Tell us about it." />
      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <aside>
              <p className="eyebrow">Project inquiry</p>
              <h2 className="mt-4 text-3xl">Tell us what you need to solve.</h2>
              <p className="mt-5 text-secondary">
                Share a clear description of the challenge, expected outcome, and any known constraints.
              </p>
            </aside>
            <ContactForm />
          </div>
        </Container>
      </Section>
    </main>
  );
}
