import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

const socialLinks = [
  { label: "X", href: "#", placeholder: true },
  { label: "Facebook", href: "#", placeholder: true },
  { label: "Instagram", href: "#", placeholder: true },
  { label: "LinkedIn", href: "#", placeholder: true },
  { label: "Crunchbase", href: "#", placeholder: true },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy text-white">
      <Container>
        <div className="footer-grid">
          <div>
            <Image
              src="/brand/spudblocks-logo-white.svg"
              alt="Spudblocks"
              width={186}
              height={38}
              className="footer-brand-logo"
            />
            <p className="mt-4 max-w-xs text-sm text-white/65">
              Intelligence. Engineering. Security.
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/50">Company</p>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <Link href="/about">About</Link>
              <Link href="/careers">Careers</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/50">Capabilities</p>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <Link href="/capabilities/ai-automation">AI & Automation</Link>
              <Link href="/capabilities/software-engineering">Software Engineering</Link>
              <Link href="/capabilities/cybersecurity">Cybersecurity</Link>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/50">Social & Community</p>
            <div className="footer-social-list">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.placeholder ? undefined : "_blank"}
                  rel={social.placeholder ? undefined : "noopener noreferrer"}
                  aria-label={`${social.label}${social.placeholder ? " — approved URL required" : " — opens in a new tab"}`}
                >
                  <span className="footer-social-icon" aria-hidden="true">
                    {social.label === "LinkedIn" ? "in" : social.label === "Facebook" ? "f" : social.label === "Instagram" ? "◎" : social.label === "Crunchbase" ? "C" : "X"}
                  </span>
                  {social.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/50">Resources</p>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <a href="#demo-media-kit" aria-label="Media Kit demo link — official URL required">Media Kit — Demo Link</a>
              <Link href="/insights">Blogs</Link>
              <a href="#privacy-policy-pending" aria-label="Privacy and Policy — URL and approved content required">Privacy &amp; Policy — Approval Required</a>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Spudblocks. All rights reserved.</p>
          <p>Engineering the Future.</p>
        </div>
      </Container>
    </footer>
  );
}
