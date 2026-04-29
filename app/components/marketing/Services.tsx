import {
  ShieldCheck,
  Server,
  Activity,
  Lock,
  Network,
  HeartHandshake,
  type LucideIcon,
} from "lucide-react";

type Service = { icon: LucideIcon; title: string; body: string };

const services: Service[] = [
  {
    icon: ShieldCheck,
    title: "Managed Security (MDR)",
    body: "Endpoint detection, threat hunting, and active response — staffed by analysts who know your environment.",
  },
  {
    icon: Server,
    title: "IT Operations",
    body: "Helpdesk, device lifecycle, M365/Google Workspace, patching, and onboarding handled end-to-end.",
  },
  {
    icon: Activity,
    title: "24/7 SOC Monitoring",
    body: "Around-the-clock telemetry across cloud, identity, and network — alerts triaged before they reach you.",
  },
  {
    icon: Lock,
    title: "Compliance & Audit Prep",
    body: "Map controls to SOC 2, HIPAA, ISO 27001, and CMMC. We do the legwork, you pass the audit.",
  },
  {
    icon: Network,
    title: "Network & Endpoint",
    body: "Zero-trust networking, VPN replacement, EDR rollout, and policy enforcement that actually holds.",
  },
  {
    icon: HeartHandshake,
    title: "Fractional vCISO",
    body: "Strategic security leadership on a budget — risk roadmaps, board reporting, vendor reviews.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative">
      <div className="mx-auto max-w-6xl px-6 py-24 border-t border-border/60">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-brand">What we do</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight">
            One partner for IT and security.
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Stop juggling vendors. RapidSec is the single team running the day-to-day
            and watching your back at 3am.
          </p>
        </div>
        <ul className="mt-14 grid gap-px bg-border/70 rounded-xl overflow-hidden md:grid-cols-2 lg:grid-cols-3 border border-border/70">
          {services.map(({ icon: Icon, title, body }) => (
            <li
              key={title}
              className="bg-background p-7 hover:bg-surface/40 transition-colors"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-brand/10 text-brand ring-1 ring-brand/25">
                <Icon className="h-5 w-5" strokeWidth={2} />
              </span>
              <h3 className="mt-5 text-lg font-medium tracking-tight">{title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
