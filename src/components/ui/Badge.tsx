import type { ReactNode } from "react";

export function Badge({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-blue/20 bg-blue/5 px-3 py-1 text-xs font-bold text-blue ${className}`}
    >
      {children}
    </span>
  );
}
