"use client";

import { useState, type FormEvent } from "react";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

type Errors = Partial<Record<"fullName" | "email" | "projectType" | "message", string>>;

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = new FormData(event.currentTarget);
    const payload = {
      fullName: String(form.get("fullName") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      companyName: String(form.get("companyName") ?? "").trim(),
      projectType: String(form.get("projectType") ?? "").trim(),
      budgetRange: String(form.get("budgetRange") ?? "").trim(),
      message: String(form.get("message") ?? "").trim(),
    };

    const nextErrors: Errors = {};
    if (payload.fullName.length < 2) nextErrors.fullName = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(payload.email)) nextErrors.email = "Enter a valid work email.";
    if (!payload.projectType) nextErrors.projectType = "Select a project type.";
    if (payload.message.length < 20) nextErrors.message = "Add at least 20 characters of project detail.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      setMessage("Please correct the highlighted fields.");
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.message || "The inquiry could not be submitted.");
      }
      setStatus("success");
      setMessage("Your inquiry was submitted successfully.");
      event.currentTarget.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "The inquiry could not be submitted.");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-border bg-white p-6 shadow-[0_16px_50px_rgba(9,24,45,0.08)] sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Full name" htmlFor="fullName" error={errors.fullName}>
          <Input id="fullName" name="fullName" autoComplete="name" aria-describedby={errors.fullName ? "fullName-error" : undefined} aria-invalid={Boolean(errors.fullName)} />
        </FormField>
        <FormField label="Work email" htmlFor="email" error={errors.email}>
          <Input id="email" name="email" type="email" autoComplete="email" aria-describedby={errors.email ? "email-error" : undefined} aria-invalid={Boolean(errors.email)} />
        </FormField>
        <FormField label="Company name (optional)" htmlFor="companyName">
          <Input id="companyName" name="companyName" autoComplete="organization" />
        </FormField>
        <FormField label="Project type" htmlFor="projectType" error={errors.projectType}>
          <Select id="projectType" name="projectType" defaultValue="" aria-invalid={Boolean(errors.projectType)}>
            <option value="" disabled>Select a project type</option>
            <option>AI & Automation</option>
            <option>Software Engineering</option>
            <option>Cybersecurity</option>
            <option>General Inquiry</option>
          </Select>
        </FormField>
        <FormField label="Budget range (optional)" htmlFor="budgetRange">
          <Select id="budgetRange" name="budgetRange" defaultValue="">
            <option value="">Prefer not to say</option>
            <option>Under approval</option>
          </Select>
        </FormField>
      </div>
      <div className="mt-5">
        <FormField label="Project details" htmlFor="message" error={errors.message}>
          <Textarea id="message" name="message" aria-describedby={errors.message ? "message-error" : undefined} aria-invalid={Boolean(errors.message)} placeholder="Describe the challenge, desired outcome, timeline, and constraints." />
        </FormField>
      </div>
      {message ? (
        <p className={`mt-5 rounded-xl px-4 py-3 text-sm ${status === "success" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`} role="status">
          {message}
        </p>
      ) : null}
      <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto" disabled={status === "loading"}>
        {status === "loading" ? "Submitting..." : "Submit Inquiry"}
      </Button>
    </form>
  );
}
