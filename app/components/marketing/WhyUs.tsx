import { Check } from "lucide-react";

const points = [
  {
    title: "U.S.-based SOC analysts",
    body: "No call centers. No ticket purgatory. Every alert lands with someone who can actually fix it.",
  },
  {
    title: "Flat, predictable pricing",
    body: "Per-seat MSP pricing with security included — not a four-quote bundling exercise.",
  },
  {
    title: "Onboarded in 14 days",
    body: "We meet you where you are. Most clients are fully monitored within two weeks of kickoff.",
  },
  {
    title: "Audit-ready by design",
    body: "Logs, policies, and evidence are continuously collected so audit season is a non-event.",
  },
];

export function WhyUs() {
  return (
    <section id="why" className="relative">
      <div className="mx-auto max-w-6xl px-6 py-24 border-t border-border/60">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16">
          <div>
            <p className="text-sm font-medium text-brand">Why RapidSec</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight">
              Built for teams that can&apos;t afford a slow Tuesday.
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              We obsess over response time, signal quality, and operational hygiene
              so your team can focus on the work that actually moves the business.
            </p>
          </div>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
            {points.map((p) => (
              <li key={p.title}>
                <div className="flex items-center gap-2">
                  <span className="grid place-items-center h-5 w-5 rounded-full bg-brand/15 text-brand">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <h3 className="font-medium tracking-tight">{p.title}</h3>
                </div>
                <p className="mt-2 text-sm text-muted leading-relaxed">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
