import { ArrowDoodle } from "@/components/illustrations/doodles";
import { ButtonLink } from "@/components/ui/button-link";
import { commissionBand, commissionSteps } from "@/data/copy";
import { commissionWhatsAppUrl } from "@/lib/inquiry";

export function CommissionSteps() {
  return (
    <section aria-labelledby="commission-title" className="bg-primary py-24 text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:grid-cols-12 md:px-8">
        <div className="flex flex-col gap-6 md:col-span-5">
          <h2 id="commission-title" className="font-display text-5xl leading-tight font-semibold text-balance">
            {commissionBand.title}
          </h2>
          <p className="text-lg leading-relaxed text-primary-foreground/90">{commissionBand.body}</p>
          <ArrowDoodle className="w-24 text-coral" />
          <div>
            <ButtonLink href={commissionWhatsAppUrl()} variant="coral" external>
              Start a commission
            </ButtonLink>
          </div>
        </div>

        <ol className="grid gap-6 md:col-span-7 md:grid-cols-2">
          {commissionSteps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-3 rounded-[2rem] bg-primary-foreground/10 p-8">
              <span className="font-display text-4xl font-semibold text-coral">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-2xl font-medium">{step.title}</h3>
              <p className="leading-relaxed text-primary-foreground/90">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
