import Link from "next/link";
import { ButtonLink } from "../ui/Button";
import { Logo } from "./Logo";

const links = [
  { href: "#services", label: "Services" },
  { href: "#why", label: "Why RapidSec" },
  { href: "#contact", label: "Contact" },
];

export function NavBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-6 h-16">
        <Link href="/" aria-label="RapidSec home">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm text-muted">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hover:text-foreground transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink href="/login" variant="ghost" size="sm">
            Sign in
          </ButtonLink>
          <ButtonLink href="#contact" variant="primary" size="sm">
            Get a review
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
