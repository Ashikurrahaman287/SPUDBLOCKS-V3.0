import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseServiceClient } from "@/lib/supabase/service";

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) {
    return NextResponse.json({ ok: false, message: "Authentication required." }, { status: 401 });
  }
  const { data: profile } = await supabase.from("admin_profiles").select("role").eq("id", auth.user.id).maybeSingle();
  if (!profile) {
    return NextResponse.json({ ok: false, message: "Authorization required." }, { status: 403 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const title = typeof payload.title === "string" ? payload.title.trim() : "";
  const slug = typeof payload.slug === "string" ? payload.slug.trim().toLowerCase() : "";
  const excerpt = typeof payload.excerpt === "string" ? payload.excerpt.trim() : null;
  const content = typeof payload.content === "string" ? payload.content.trim() : "";
  const status = payload.status === "published" || payload.status === "archived" ? payload.status : "draft";

  if (!title || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !content) {
    return NextResponse.json({ ok: false, message: "Title, valid slug, and content are required." }, { status: 400 });
  }

  const service = createSupabaseServiceClient();
  if (!service) {
    return NextResponse.json({ ok: false, message: "Supabase is not configured." }, { status: 503 });
  }

  const { error } = await service.from("articles").insert({
    title,
    slug,
    excerpt,
    content,
    status,
    author_id: auth.user.id,
    publication_date: status === "published" ? new Date().toISOString() : null,
  });
  if (error) {
    return NextResponse.json({ ok: false, message: "The article could not be saved." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
