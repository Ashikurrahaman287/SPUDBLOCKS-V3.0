import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createSupabaseServiceClient } from "@/lib/supabase/service";
import { Container } from "@/components/ui/Container";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: `Insight | ${slug}`, robots: { index: true, follow: true } };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = createSupabaseServiceClient();
  if (!service) notFound();
  const { data } = await service
    .from("articles")
    .select("title,excerpt,content,publication_date")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (!data) notFound();

  return (
    <main className="bg-white py-16 sm:py-20">
      <Container>
        <article className="mx-auto max-w-3xl">
          <p className="eyebrow">Insight</p>
          <h1 className="mt-5 text-5xl">{data.title}</h1>
          {data.excerpt ? <p className="mt-6 text-lg text-secondary">{data.excerpt}</p> : null}
          <div className="prose mt-10 max-w-none whitespace-pre-wrap text-secondary">{data.content}</div>
        </article>
      </Container>
    </main>
  );
}
