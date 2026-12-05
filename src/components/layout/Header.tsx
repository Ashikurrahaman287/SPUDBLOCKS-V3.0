"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const capabilities = [
  { label: "AI & Automation", href: "/capabilities/ai-automation" },
  { label: "Software Engineering", href: "/capabilities/software-engineering" },
  { label: "Cybersecurity", href: "/capabilities/cybersecurity" },
];

const navigation = [
  { label: "About", href: "/about" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Architecture", href: "/#architecture" },
  { label: "Process", href: "/#process" },
  { label: "Industries", href: "/#industries" },
  { label: "Insights", href: "/insights" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-50">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" className="flex items-center gap-3" aria-label="Spudblocks home">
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
            <Link className="text-sm font-semibold hover:text-blue" href={item.href} key={item.label}>{item.label}</Link>
          ))}
          <Link className="header-project-link" href="/contact">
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

      {open ? (
        <nav id="mobile-navigation" className="border-t border-border bg-white px-5 py-5 lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {[...navigation, { label: "Home", href: "/" }].map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-semibold hover:bg-light">
                {item.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-border pt-3">
              {capabilities.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-secondary hover:bg-light">
                  {item.label}
                </Link>
              ))}
            </div>
            <Link href="/contact" onClick={() => setOpen(false)} className="mt-3 flex h-12 items-center justify-center rounded-xl bg-blue text-sm font-bold text-white">
              Start a Project
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
