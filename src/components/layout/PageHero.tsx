import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function PageHero({
  eyebrow,
  title,
  description,
  cta,
}: {
  eyebrow: string;
  title: string;
  description: string;
  cta?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24 lg:py-28">
      <div className="absolute right-[-10%] top-[-40%] h-96 w-96 rounded-full bg-blue/15 blur-3xl" />
      <Container className="relative">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-white">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-white/70">{description}</p>
        {cta ? (
          <Link href={cta.href} className="mt-8 inline-flex h-13 items-center rounded-xl bg-blue px-6 text-sm font-bold text-white">
            {cta.label}
          </Link>
        ) : null}
      </Container>
    </section>
  );
}
