import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createSupabaseServiceClient } from "@/lib/supabase/service";
import { Container } from "@/components/ui/Container";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: `Project | ${slug}`, robots: { index: true, follow: true } };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = createSupabaseServiceClient();
  if (!service) notFound();
  const { data } = await service
    .from("portfolio_projects")
    .select("title,summary,challenge,solution,approach,technologies,verified_outcome")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (!data) notFound();

  return (
    <main className="bg-white py-16 sm:py-20">
      <Container>
        <article className="mx-auto max-w-4xl">
          <p className="eyebrow">Case study</p>
          <h1 className="mt-5">{data.title}</h1>
          {data.summary ? <p className="mt-6 text-lg text-secondary">{data.summary}</p> : null}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[["Challenge", data.challenge], ["Solution", data.solution], ["Engineering approach", data.approach], ["Verified outcome", data.verified_outcome]].map(([label, copy]) => (
              copy ? <section key={label} className="rounded-2xl border border-border p-6"><h2 className="text-xl">{label}</h2><p className="mt-3 text-sm text-secondary">{copy}</p></section> : null
            ))}
          </div>
        </article>
      </Container>
    </main>
  );
}
