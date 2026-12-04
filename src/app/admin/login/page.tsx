"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: String(form.get("email") ?? ""), password: String(form.get("password") ?? "") }),
    });
    const result = (await response.json()) as { ok?: boolean; message?: string };
    setLoading(false);
    if (!response.ok || !result.ok) {
      setError(result.message || "Login failed.");
      return;
    }
    router.push("/admin");
  }

  return (
    <main className="min-h-[calc(100vh-80px)] bg-light">
      <Container className="flex min-h-[calc(100vh-80px)] items-center justify-center py-16">
        <form onSubmit={onSubmit} className="w-full max-w-md rounded-3xl border border-border bg-white p-7 shadow-[0_16px_50px_rgba(9,24,45,0.08)]">
          <p className="eyebrow">Administration</p>
          <h1 className="mt-4 text-3xl">Administrator login</h1>
          <div className="mt-7 space-y-5">
            <FormField label="Email" htmlFor="admin-email">
              <Input id="admin-email" name="email" type="email" autoComplete="email" required />
            </FormField>
            <FormField label="Password" htmlFor="admin-password">
              <Input id="admin-password" name="password" type="password" autoComplete="current-password" required />
            </FormField>
          </div>
          {error ? <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}
          <Button type="submit" size="lg" className="mt-6 w-full" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</Button>
        </form>
      </Container>
    </main>
  );
}
