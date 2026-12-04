"use client";

import { useState, type FormEvent } from "react";
import { Container } from "@/components/ui/Container";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

export default function NewArticlePage() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: String(form.get("title") ?? ""),
        slug: String(form.get("slug") ?? ""),
        excerpt: String(form.get("excerpt") ?? ""),
        content: String(form.get("content") ?? ""),
        status: String(form.get("status") ?? "draft"),
      }),
    });
    const result = (await response.json()) as { ok?: boolean; message?: string };
    setLoading(false);
    if (!response.ok || !result.ok) {
      setMessage(result.message || "The article could not be saved.");
      return;
    }
    setMessage("Article saved successfully.");
    event.currentTarget.reset();
  }

  return (
    <main className="min-h-[calc(100vh-80px)] bg-light py-12">
      <Container>
        <p className="eyebrow">Administration</p>
        <h1 className="mt-4 text-4xl">New article</h1>
        <form className="mt-8 max-w-3xl rounded-3xl border border-border bg-white p-6" onSubmit={onSubmit}>
          <div className="grid gap-5">
            <FormField label="Title" htmlFor="title"><Input id="title" name="title" required /></FormField>
            <FormField label="Slug" htmlFor="slug"><Input id="slug" name="slug" required /></FormField>
            <FormField label="Excerpt" htmlFor="excerpt"><Textarea id="excerpt" name="excerpt" /></FormField>
            <FormField label="Content" htmlFor="content"><Textarea id="content" name="content" className="min-h-64" required /></FormField>
            <FormField label="Status" htmlFor="status"><Select id="status" name="status" defaultValue="draft"><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></Select></FormField>
          </div>
          {message ? <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{message}</p> : null}
          <Button type="submit" size="lg" className="mt-6" disabled={loading}>{loading ? "Saving..." : "Save article"}</Button>
        </form>
      </Container>
    </main>
  );
}
