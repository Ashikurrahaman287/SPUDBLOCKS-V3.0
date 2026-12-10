import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/spudblocks/", icon: "f", external: true },
  { label: "Instagram", href: "https://www.instagram.com/spudblocks_com/", icon: "◎", external: true },
  { label: "X", href: "https://x.com/superblocks", icon: "X", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/spudblocks", icon: "in", external: true },
  { label: "Crunchbase", href: "https://www.crunchbase.com/organization/spudblocks", icon: "C", external: true },
  { label: "Medium", href: "https://spudblocks.medium.com/", icon: "M", external: true },
  { label: "Brand" , href: "https://brandfetch.com/spudblocks.com/", icon: "B", external: true},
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
            <address className="footer-contact">
              <span>Phone: <a href="tel:+8801845278579">+880 1845-278579 (BD)</a></span>
              <span>Phone: <a href="tel:+14099655574">+1 (409) 965-5574 (Overseas)</a></span>
              <span>Email: <a href="mailto:business@spudblocks.com">business@spudblocks.com</a></span>
              <span>Email: <a href="mailto:ceo@spudblocks.com">ceo@spudblocks.com</a></span>
              <span>Location 01: Block A, Road 01, Aftabnagar, Dhaka, Bangladesh</span>
              <span>Location 02: 34/2 Mujib Sharok, Bylen Sostitola, Opposite of Sonali Bank, Jashore, Bangladesh </span>
              <span>Location 03: T4N, Red Deer, Alberta, Canada </span>
              
            </address>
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
                social.href ? (
                  <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`${social.label} — opens in a new tab`}>
                    <span className="footer-social-icon" aria-hidden="true">{social.icon}</span>
                    {social.label}
                  </a>
                ) : (
                  <span className="footer-social-unavailable" key={social.label} aria-disabled="true" aria-label={`${social.label} profile URL not supplied`}>
                    <span className="footer-social-icon" aria-hidden="true">{social.icon}</span>
                    <span>{social.label}</span>
                    <small>URL needed</small>
                  </span>
                )
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/50">Explore</p>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <Link href="/industries">Industries</Link>
              <Link href="/work">Work</Link>
              <Link href="/insights">Insights</Link>
              <Link href="/privacy-policy">Privacy Policy</Link>
            
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2018 – 2026 Spudblocks. All Rights Reserved.</p>
          <p>Engineering the Future.</p>
        </div>
      </Container>
    </footer>
  );
}
