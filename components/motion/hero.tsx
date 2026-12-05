"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArchSketch, BrushStroke } from "@/components/illustrations/doodles";
import { ButtonLink } from "@/components/ui/button-link";
import { artist } from "@/data/artist";
import { getArtworkBySlug } from "@/data/artworks";
import { altText } from "@/lib/artwork";
import { EASE_OUT, gsap, motionAllowed } from "@/lib/motion";

const FEATURED_SLUG = "the-poppy";

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const artwork = getArtworkBySlug(FEATURED_SLUG);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !motionAllowed()) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-line]", { y: 60, opacity: 0, duration: 0.9, ease: EASE_OUT, stagger: 0.12 });
      gsap.from("[data-hero-portrait]", { x: 40, opacity: 0, duration: 1.1, ease: EASE_OUT, delay: 0.2 });
      gsap.from("[data-hero-card]", { y: 60, rotate: 6, opacity: 0, duration: 1, ease: EASE_OUT, delay: 0.6 });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} aria-labelledby="hero-title" className="relative overflow-hidden border-b border-border">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pt-12 pb-20 md:grid-cols-12 md:gap-10 md:px-8 md:pt-16 md:pb-28">
        <div className="flex flex-col gap-7 md:col-span-7">
          <p data-hero-line className="font-label text-sm font-semibold tracking-[0.3em] text-muted-foreground uppercase">
            Abu Dhabi, UAE
          </p>

          <h1 id="hero-title" className="font-display leading-[0.8] font-extrabold uppercase">
            <span data-hero-line className="block text-[clamp(5.5rem,19vw,15rem)] text-primary">
              Ayaz
            </span>
            <span data-hero-line className="relative block w-fit text-[clamp(5.5rem,19vw,15rem)] text-coral">
              Arts
              <BrushStroke className="pointer-events-none absolute -bottom-3 left-0 h-5 w-full text-primary md:h-7" />
            </span>
          </h1>

          <p data-hero-line className="font-brush text-3xl text-coral -rotate-2 md:text-4xl">
            colour, contrast &amp; expression
          </p>

          <p data-hero-line className="font-display text-xl font-semibold tracking-wide text-foreground uppercase md:text-2xl">
            Painter · Sculptor · Visual Arts Teacher · Event Organizer
          </p>

          <p data-hero-line className="max-w-xl text-lg leading-relaxed text-muted-foreground">{artist.summary}</p>

          <div data-hero-line className="flex flex-wrap gap-4">
            <ButtonLink href="/gallery" variant="primary">
              Explore my art
            </ButtonLink>
            <ButtonLink href="/about" variant="outline">
              Meet the artist
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md md:col-span-5 md:max-w-none">
          <ArchSketch className="pointer-events-none absolute -top-12 -right-4 hidden w-36 text-primary/40 md:block" />

          <div data-hero-portrait className="relative">
            <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 bg-coral" />
            <div className="relative aspect-[4/5] overflow-hidden bg-surface">
              <Image
                src="/assets/img/hhhh.jpg"
                alt={`${artist.name} painting in his studio with a palette of acrylic colours`}
                fill
                priority
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>

          {artwork && (
            <figure
              data-hero-card
              className="absolute -bottom-8 -left-4 w-40 -rotate-3 border-4 border-paper bg-card p-2 shadow-xl md:-left-10 md:w-52"
            >
              <Image
                src={artwork.image.src}
                alt={altText(artwork)}
                width={artwork.image.width}
                height={artwork.image.height}
                sizes="210px"
                className="h-auto w-full"
              />
              <figcaption className="px-1 pt-2 font-label text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                {artwork.title}
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}
