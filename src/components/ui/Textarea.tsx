import type { TextareaHTMLAttributes } from "react";

export function Textarea({
  className = "",
  "aria-invalid": ariaInvalid,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      aria-invalid={ariaInvalid}
      className={`min-h-32 w-full resize-y rounded-xl border border-border bg-white px-4 py-3 text-sm text-navy placeholder:text-secondary/70 disabled:cursor-not-allowed disabled:bg-light ${className}`}
      {...props}
    />
  );
}
