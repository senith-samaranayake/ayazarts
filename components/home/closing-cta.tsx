import { Cloud, Flower, Sparkle } from "@/components/illustrations/doodles";
import { ButtonLink } from "@/components/ui/button-link";
import { artist } from "@/data/artist";

export function ClosingCta() {
  return (
    <section aria-labelledby="closing-cta-title" className="px-4 pb-24 md:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[3rem] bg-coral px-8 py-16 text-on-coral md:px-16 md:py-24">
        <Cloud className="pointer-events-none absolute -top-6 -left-6 w-40 text-paper/40" />
        <Flower className="pointer-events-none absolute right-8 bottom-6 size-24 text-primary/30 md:size-32" />
        <Sparkle className="pointer-events-none absolute top-10 right-16 size-10 text-paper" />

        <div className="relative flex max-w-3xl flex-col gap-10">
          <h2
            id="closing-cta-title"
            className="font-display text-5xl leading-[0.95] font-semibold text-balance md:text-8xl"
          >
            Let&apos;s make something <span className="font-serif italic">beautiful!</span>
          </h2>

          <div className="flex flex-wrap gap-4">
            <ButtonLink href={artist.whatsappUrl} variant="primary" external>
              Message on WhatsApp
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" className="border-on-coral text-on-coral hover:bg-paper">
              Contact Ayaz
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
