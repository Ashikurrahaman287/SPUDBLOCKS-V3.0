import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-border bg-white p-6 shadow-[0_10px_30px_rgba(9,24,45,0.06)] ${className}`}
    >
      {children}
    </div>
  );
}
