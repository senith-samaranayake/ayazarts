import { ButtonLink } from "@/components/ui/button-link";
import { commissionBand, workshopBand } from "@/data/copy";
import { commissionWhatsAppUrl } from "@/lib/inquiry";

export function CommissionBand() {
  return (
    <section aria-labelledby="commission-band-title" className="bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-2 md:px-8">
        <div>
          <h2 id="commission-band-title" className="font-display text-4xl md:text-5xl">
            {commissionBand.title}
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{commissionBand.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={commissionWhatsAppUrl()}>Start on WhatsApp</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Send a message
            </ButtonLink>
          </div>
        </div>

        <div className="border-t border-line pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
          <h3 className="font-display text-3xl">{workshopBand.title}</h3>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{workshopBand.body}</p>
          <div className="mt-8">
            <ButtonLink href="/contact" variant="secondary">
              Ask about workshops
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
