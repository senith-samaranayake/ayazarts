import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/section-heading";
import { commissionSteps } from "@/data/copy";
import { commissionWhatsAppUrl } from "@/lib/inquiry";

export function CommissionSteps() {
  return (
    <section aria-labelledby="commission-title" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <SectionHeading id="commission-title" eyebrow="Commissions" title="How a commission works" />

        <ol className="mt-14 grid gap-8 md:grid-cols-4">
          {commissionSteps.map((step, index) => (
            <li key={step.title} className="border-t border-gold pt-6">
              <p className="font-display text-3xl text-muted">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 text-lg font-medium text-ink">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <ButtonLink href={commissionWhatsAppUrl()}>Start a commission on WhatsApp</ButtonLink>
        </div>
      </div>
    </section>
  );
}
