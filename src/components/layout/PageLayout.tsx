import type { ReactNode } from "react";

export function PageLayout({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <main className={`min-h-screen overflow-hidden ${className}`}>{children}</main>;
}
