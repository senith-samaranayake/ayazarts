import { BrushStroke } from "@/components/illustrations/doodles";
import { ButtonLink } from "@/components/ui/button-link";
import { artist } from "@/data/artist";

export function ClosingCta() {
  return (
    <section aria-labelledby="closing-cta-title" className="px-4 pb-24 md:px-8">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden px-6 py-20 text-primary-foreground md:px-16 md:py-28">
        <BrushStroke className="absolute inset-0 -z-10 h-full w-full text-primary" />

        <div className="relative flex max-w-4xl flex-col gap-10">
          <h2
            id="closing-cta-title"
            className="font-display text-[clamp(3.5rem,10vw,8rem)] leading-[0.82] font-extrabold uppercase text-balance"
          >
            Let&apos;s make something
            <span className="block font-brush normal-case text-coral -rotate-2 text-[1.1em] leading-none">beautiful!</span>
          </h2>

          <div className="flex flex-wrap gap-4">
            <ButtonLink href={artist.whatsappUrl} variant="coral" external>
              Message on WhatsApp
            </ButtonLink>
            <ButtonLink
              href="/contact"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              Contact Ayaz
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
