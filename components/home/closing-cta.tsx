import { ButtonLink } from "@/components/ui/button-link";
import { artist } from "@/data/artist";

export function ClosingCta() {
  return (
    <section aria-labelledby="closing-cta-title" className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
      <div className="flex flex-col gap-10 rounded-[2.5rem] bg-primary px-8 py-16 text-primary-foreground md:px-16 md:py-24 lg:flex-row lg:items-center lg:justify-between">
        <h2
          id="closing-cta-title"
          className="font-display text-5xl leading-[1] font-extrabold text-balance md:text-7xl"
        >
          Let&apos;s make something{" "}
          <span className="inline-block bg-accent px-3 text-accent-foreground">beautiful.</span>
        </h2>
        <div className="flex flex-col gap-4 sm:flex-row">
          <ButtonLink href={artist.whatsappUrl} variant="accent" external>
            Chat on WhatsApp
          </ButtonLink>
          <ButtonLink href="/contact" variant="inverse">
            Contact me
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
