import { redirect } from "next/navigation";
import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseServiceClient } from "@/lib/supabase/service";
import { Container } from "@/components/ui/Container";

export const dynamic = "force-dynamic";

export default async function AdminArticlesPage() {
  const supabase = await createSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/admin/login");
  const { data: profile } = await supabase.from("admin_profiles").select("role").eq("id", auth.user.id).maybeSingle();
  if (!profile) redirect("/admin/login");

  const service = createSupabaseServiceClient();
  const { data: articles } = service
    ? await service.from("articles").select("id,title,slug,status,updated_at").order("updated_at", { ascending: false })
    : { data: null };

  return (
    <main className="min-h-[calc(100vh-80px)] bg-light py-12">
      <Container>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Administration</p>
            <h1 className="mt-4 text-4xl">Articles</h1>
          </div>
          <Link href="/admin/articles/new" className="inline-flex h-12 items-center rounded-xl bg-blue px-5 text-sm font-bold text-white">New article</Link>
        </div>
        <div className="mt-8 space-y-4">
          {!articles?.length ? (
            <div className="rounded-2xl border border-border bg-white p-6 text-secondary">
              No articles have been created or Supabase is not configured.
            </div>
          ) : articles.map((article) => (
            <article key={article.id} className="flex items-center justify-between rounded-2xl border border-border bg-white p-5">
              <div>
                <h2 className="text-lg">{article.title}</h2>
                <p className="mt-1 text-sm text-secondary">/{article.slug} · {article.status}</p>
              </div>
              <span className="text-xs text-secondary">Updated {new Date(article.updated_at).toLocaleDateString()}</span>
            </article>
          ))}
        </div>
      </Container>
    </main>
  );
}
