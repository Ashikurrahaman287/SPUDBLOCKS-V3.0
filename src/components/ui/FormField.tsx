import type { ReactNode } from "react";

export function FormField({
  label,
  htmlFor,
  error,
  helper,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  helper?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-navy">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="text-sm font-medium text-red-700" role="alert">
          {error}
        </p>
      ) : helper ? (
        <p id={`${htmlFor}-helper`} className="text-sm text-secondary">
          {helper}
        </p>
      ) : null}
    </div>
  );
}
