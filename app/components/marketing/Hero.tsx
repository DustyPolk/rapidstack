import { ArrowRight, ShieldCheck } from "lucide-react";
import { ButtonLink } from "../ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-grid pointer-events-none" />
      <div aria-hidden className="absolute inset-x-0 -top-40 h-[480px] glow pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6 pt-24 pb-28 md:pt-32 md:pb-36">
        <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface/40 px-3 py-1 text-xs text-muted backdrop-blur">
          <ShieldCheck className="h-3.5 w-3.5 text-brand" />
          Managed IT &amp; 24/7 Cybersecurity
        </div>
        <h1 className="mt-6 max-w-3xl text-balance text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
          Security that moves at the
          <span className="text-brand"> speed </span>
          of your business.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted leading-relaxed">
          RapidSec Technologies is the managed security partner for growing
          companies. We monitor your stack around the clock, harden your
          infrastructure, and respond to threats in minutes — not days.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <ButtonLink href="#contact" size="lg">
            Get a free security review
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="/login" variant="secondary" size="lg">
            Client sign in
          </ButtonLink>
        </div>
        <dl className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl">
          {[
            ["99.99%", "SLA uptime"],
            ["<15 min", "Incident response"],
            ["SOC 2", "Type II aligned"],
            ["24/7/365", "SOC coverage"],
          ].map(([k, v]) => (
            <div key={v} className="border-l border-border/70 pl-4">
              <dt className="text-2xl font-semibold tracking-tight">{k}</dt>
              <dd className="mt-1 text-sm text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
