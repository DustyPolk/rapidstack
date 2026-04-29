import Link from "next/link";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { Logo } from "../components/marketing/Logo";
import { signOutAction } from "../actions/auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = await withAuth({ ensureSignedIn: true });

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-border/60 bg-background/80 backdrop-blur sticky top-0 z-30">
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <Link href="/dashboard" aria-label="Dashboard home">
            <Logo />
          </Link>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-sm text-muted">
              {user.email}
            </span>
            <form action={signOutAction}>
              <button
                type="submit"
                className="h-8 px-3 rounded-md text-sm border border-border text-foreground/85 hover:text-foreground hover:bg-surface-2/60 transition-colors"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
