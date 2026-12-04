import { NextResponse } from "next/server";
import { createSupabaseServiceClient } from "@/lib/supabase/service";

const rateLimit = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

function validate(payload: Record<string, unknown>) {
  const fullName = typeof payload.fullName === "string" ? payload.fullName.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const projectType = typeof payload.projectType === "string" ? payload.projectType.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const companyName = typeof payload.companyName === "string" ? payload.companyName.trim() : null;
  const budgetRange = typeof payload.budgetRange === "string" ? payload.budgetRange.trim() : null;

  if (fullName.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || !projectType || message.length < 20) {
    return null;
  }

  return {
    full_name: fullName.slice(0, 120),
    email: email.slice(0, 254),
    company_name: companyName?.slice(0, 160) || null,
    project_type: projectType.slice(0, 80),
    budget_range: budgetRange?.slice(0, 80) || null,
    message: message.slice(0, 5000),
  };
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const now = Date.now();
  const entry = rateLimit.get(ip);

  if (!entry || entry.resetAt <= now) {
    rateLimit.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
  } else if (entry.count >= 5) {
    return NextResponse.json({ ok: false, message: "Too many inquiries were submitted. Please try again later." }, { status: 429 });
  } else {
    entry.count += 1;
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const inquiry = validate(payload);
  if (!inquiry) {
    return NextResponse.json({ ok: false, message: "Please check the submitted fields." }, { status: 400 });
  }

  const serviceClient = createSupabaseServiceClient();
  if (!serviceClient) {
    return NextResponse.json(
      { ok: false, message: "Inquiry delivery is not configured yet. Please contact the site owner." },
      { status: 503 },
    );
  }

  const supabase = serviceClient;
  const { error } = await supabase.from("contact_inquiries").insert(inquiry);
  if (error) {
    return NextResponse.json({ ok: false, message: "The inquiry could not be submitted." }, { status: 500 });
  }

  return NextResponse.json({ ok: true, message: "Your inquiry was submitted successfully." });
}
