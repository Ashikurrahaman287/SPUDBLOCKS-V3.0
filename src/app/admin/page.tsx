import { redirect } from "next/navigation";
import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseServiceClient } from "@/lib/supabase/service";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const supabase = await createSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/admin/login");

  const { data: profile } = await supabase.from("admin_profiles").select("role,display_name").eq("id", auth.user.id).maybeSingle();
  if (!profile) redirect("/admin/login");

  const service = createSupabaseServiceClient();
  const [{ count: inquiryCount }, { count: draftArticleCount }, { count: publishedArticleCount }] = service
    ? await Promise.all([
        service.from("contact_inquiries").select("id", { count: "exact", head: true }),
        service.from("articles").select("id", { count: "exact", head: true }).eq("status", "draft"),
        service.from("articles").select("id", { count: "exact", head: true }).eq("status", "published"),
      ])
    : [{ count: null }, { count: null }, { count: null }];

  return (
    <main className="min-h-[calc(100vh-80px)] bg-light py-12">
      <Container>
        <p className="eyebrow">Administration</p>
        <h1 className="mt-4 text-4xl">Welcome{profile.display_name ? `, ${profile.display_name}` : ""}</h1>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <Card><p className="text-sm text-secondary">Inquiries</p><p className="mt-2 text-3xl font-bold text-navy">{inquiryCount ?? "—"}</p></Card>
          <Card><p className="text-sm text-secondary">Draft articles</p><p className="mt-2 text-3xl font-bold text-navy">{draftArticleCount ?? "—"}</p></Card>
          <Card><p className="text-sm text-secondary">Published articles</p><p className="mt-2 text-3xl font-bold text-navy">{publishedArticleCount ?? "—"}</p></Card>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/admin/inquiries" className="inline-flex h-12 items-center rounded-xl bg-navy px-5 text-sm font-bold text-white">Manage inquiries</Link>
          <Link href="/admin/articles" className="inline-flex h-12 items-center rounded-xl border border-border bg-white px-5 text-sm font-bold text-navy">Manage articles</Link>
        </div>
      </Container>
    </main>
  );
}
