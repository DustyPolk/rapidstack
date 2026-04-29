import { withAuth } from "@workos-inc/authkit-nextjs";

export default async function DashboardPage() {
  const { user } = await withAuth({ ensureSignedIn: true });
  const greeting = user.firstName ?? user.email.split("@")[0];

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm font-medium text-brand">Dashboard</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">
        Welcome back, {greeting}.
      </h1>
      <p className="mt-4 text-muted max-w-xl">
        You&apos;re signed in to the RapidSec client portal. Real features land
        here next — tickets, asset inventory, and your live security posture.
      </p>

      <div className="mt-10 grid gap-px bg-border/70 rounded-xl overflow-hidden md:grid-cols-3 border border-border/70">
        {[
          ["Account", user.email],
          ["WorkOS ID", user.id],
          ["Status", "Active"],
        ].map(([k, v]) => (
          <div key={k} className="bg-background p-6">
            <dt className="text-xs uppercase tracking-wider text-muted">{k}</dt>
            <dd className="mt-2 text-sm font-medium break-all">{v}</dd>
          </div>
        ))}
      </div>
    </div>
  );
}
