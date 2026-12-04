import type { InputHTMLAttributes } from "react";

export function Input({
  className = "",
  "aria-invalid": ariaInvalid,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      aria-invalid={ariaInvalid}
      className={`h-12 w-full rounded-xl border border-border bg-white px-4 text-sm text-navy placeholder:text-secondary/70 disabled:cursor-not-allowed disabled:bg-light ${className}`}
      {...props}
    />
  );
}
