"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { motionPresets } from "@/components/motion/presets";

const navigation = [
  { label: "About", href: "/about" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Architecture", href: "/architecture" },
  { label: "Process", href: "/process" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  function isActive(href: string) {
    return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  }

  return (
    <header className="site-header sticky top-0 z-50">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" scroll className="flex items-center gap-3" aria-label="Spudblocks home" onClick={() => setOpen(false)}>
          <Image
            src="/brand/spudblocks-logo-white.svg"
            alt="Spudblocks"
            width={186}
            height={38}
            priority
            className="header-brand-logo"
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link
              className={`top-nav-link text-sm font-semibold hover:text-blue${isActive(item.href) ? " is-active" : ""}`}
              href={item.href}
              scroll
              key={item.label}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link className="header-project-link" href="/contact" scroll aria-current={pathname === "/contact" ? "page" : undefined}>
            Start a Project
          </Link>
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-xl border border-border lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="text-xl" aria-hidden="true">{open ? "×" : "≡"}</span>
        </button>
      </div>

      <AnimatePresence initial={false}>
      {open ? (
        <motion.nav
          id="mobile-navigation"
          className="border-t border-border bg-white px-5 py-5 lg:hidden"
          aria-label="Mobile navigation"
          initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={prefersReducedMotion ? { duration: 0 } : motionPresets.hover}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                scroll
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`mobile-nav-link rounded-lg px-3 py-3 text-sm font-semibold hover:bg-light${isActive(item.href) ? " is-active" : ""}`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" scroll onClick={() => setOpen(false)} className="mt-3 flex h-12 items-center justify-center rounded-xl bg-blue text-sm font-bold text-white" aria-current={pathname === "/contact" ? "page" : undefined}>
              Start a Project
            </Link>
          </div>
        </motion.nav>
      ) : null}
      </AnimatePresence>
    </header>
  );
}
