import type { SelectHTMLAttributes } from "react";

export function Select({
  className = "",
  "aria-invalid": ariaInvalid,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      aria-invalid={ariaInvalid}
      className={`h-12 w-full rounded-xl border border-border bg-white px-4 text-sm text-navy disabled:cursor-not-allowed disabled:bg-light ${className}`}
      {...props}
    />
  );
}
