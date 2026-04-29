import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <Logo />
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} RapidSec Technologies. All rights reserved.
        </p>
        <div className="flex gap-5 text-xs text-muted">
          <a href="#" className="hover:text-foreground transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Status
          </a>
        </div>
      </div>
    </footer>
  );
}
