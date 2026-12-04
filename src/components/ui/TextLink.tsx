import Link from "next/link";
import type { ReactNode } from "react";

export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 font-semibold text-blue transition hover:text-purple ${className}`}
    >
      {children}
    </Link>
  );
}
