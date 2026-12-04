import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseServiceClient } from "@/lib/supabase/service";
import { Container } from "@/components/ui/Container";

export const dynamic = "force-dynamic";

export default async function AdminInquiriesPage() {
  const supabase = await createSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/admin/login");
  const { data: profile } = await supabase.from("admin_profiles").select("role").eq("id", auth.user.id).maybeSingle();
  if (!profile) redirect("/admin/login");

  const service = createSupabaseServiceClient();
  const { data: inquiries } = service
    ? await service.from("contact_inquiries").select("*").order("created_at", { ascending: false }).limit(100)
    : { data: null };

  return (
    <main className="min-h-[calc(100vh-80px)] bg-light py-12">
      <Container>
        <p className="eyebrow">Administration</p>
        <h1 className="mt-4 text-4xl">Project inquiries</h1>
        <div className="mt-8 space-y-4">
          {!inquiries?.length ? (
            <div className="rounded-2xl border border-border bg-white p-6 text-secondary">
              No inquiries are available or Supabase is not configured.
            </div>
          ) : inquiries.map((inquiry) => (
            <article key={inquiry.id} className="rounded-2xl border border-border bg-white p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-xl">{inquiry.full_name}</h2>
                  <p className="mt-1 text-sm text-secondary">{inquiry.email} · {inquiry.project_type}</p>
                </div>
                <span className="rounded-full bg-light px-3 py-1 text-xs font-bold capitalize text-navy">{inquiry.status}</span>
              </div>
              <p className="mt-5 whitespace-pre-wrap text-sm text-secondary">{inquiry.message}</p>
            </article>
          ))}
        </div>
      </Container>
    </main>
  );
}
