import { ArrowRight } from "lucide-react";
import { ButtonLink } from "../ui/Button";

export function CTA() {
  return (
    <section id="contact" className="relative">
      <div className="mx-auto max-w-6xl px-6 py-24 border-t border-border/60">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-surface/40 p-10 md:p-14">
          <div
            aria-hidden
            className="absolute -inset-px -z-10 bg-grid opacity-60 pointer-events-none"
          />
          <div
            aria-hidden
            className="absolute inset-x-0 -bottom-40 h-[320px] glow opacity-80 pointer-events-none"
          />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Book a 30-minute security review.
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              We&apos;ll walk through your environment, identify the highest-impact
              gaps, and send you a one-page action plan. No pitch deck.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="mailto:hello@rapidsec.example" size="lg">
                Email our team
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/login" variant="secondary" size="lg">
                Existing client? Sign in
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
