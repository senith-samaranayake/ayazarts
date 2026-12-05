"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Blob, Cloud, Flower, LoopCircle, Sparkle, Squiggle } from "@/components/illustrations/doodles";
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
      gsap.from("[data-hero-line]", { y: 48, opacity: 0, duration: 0.9, ease: EASE_OUT, stagger: 0.12 });
      gsap.from("[data-hero-portrait]", { scale: 0.9, rotate: -3, opacity: 0, duration: 1.2, ease: EASE_OUT, delay: 0.2 });
      gsap.from("[data-hero-card]", { y: 60, rotate: 8, opacity: 0, duration: 1.1, ease: EASE_OUT, delay: 0.6 });
      gsap.to("[data-hero-float]", { y: -14, yoyo: true, repeat: -1, duration: 3.2, ease: "sine.inOut", stagger: 0.4 });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-12 pb-20 md:grid-cols-12 md:px-8 md:pt-20 md:pb-28">
        <div className="flex flex-col gap-8 md:col-span-6">
          <p data-hero-line className="flex items-center gap-3 font-label text-sm font-medium tracking-[0.2em] text-muted-foreground uppercase">
            <span className="inline-block size-2 rounded-full bg-coral" aria-hidden="true" />
            Abu Dhabi, UAE
          </p>

          <h1 id="hero-title" className="font-display font-semibold leading-[0.9] text-balance">
            <span data-hero-line className="block text-[clamp(4.5rem,13vw,10rem)] text-primary">
              Hello!
            </span>
            <span data-hero-line className="mt-4 block text-[clamp(2.25rem,6vw,4.5rem)] text-foreground">
              I&apos;m Ayaz.
            </span>
          </h1>

          <p data-hero-line className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            {artist.summary}
          </p>

          <p data-hero-line className="font-display text-xl font-medium text-foreground">
            Painter · Sculptor · Professional Visual Arts Teacher · Event Organizer
          </p>

          <div data-hero-line className="flex flex-wrap gap-4">
            <ButtonLink href="/gallery" variant="primary">
              Explore my art
            </ButtonLink>
            <ButtonLink href="/about" variant="outline">
              Meet the artist
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md md:col-span-6 md:max-w-none">
          <Cloud data-hero-float className="pointer-events-none absolute -top-10 -left-6 w-36 text-muted-blue md:w-48" />
          <Blob className="pointer-events-none absolute -right-8 top-6 w-56 text-blush md:w-72" />
          <Flower data-hero-float className="pointer-events-none absolute -top-4 right-4 size-16 text-coral md:size-24" />
          <Sparkle data-hero-float className="pointer-events-none absolute top-1/3 -left-4 size-8 text-beige" />
          <LoopCircle className="pointer-events-none absolute -bottom-6 -right-2 hidden w-40 text-primary md:block" />

          <div data-hero-portrait className="relative aspect-square overflow-hidden rounded-t-full rounded-b-[2.5rem] border-8 border-paper bg-surface shadow-[10px_10px_0_var(--coral)]">
            <Image
              src="/assets/img/about.jpg"
              alt={`Portrait of ${artist.name}, visual artist`}
              width={1200}
              height={1200}
              priority
              sizes="(min-width: 768px) 40vw, 90vw"
              className="h-full w-full object-cover"
            />
          </div>

          {artwork && (
            <figure
              data-hero-card
              className="absolute -bottom-10 -left-4 w-36 rotate-[-6deg] rounded-2xl border-4 border-paper bg-card p-2 shadow-lg md:-left-12 md:w-48"
            >
              <Image
                src={artwork.image.src}
                alt={altText(artwork)}
                width={artwork.image.width}
                height={artwork.image.height}
                sizes="200px"
                className="h-auto w-full rounded-xl"
              />
              <figcaption className="px-1 pt-2 font-label text-xs font-semibold text-muted-foreground">
                {artwork.title}
              </figcaption>
            </figure>
          )}

          <Squiggle data-hero-float className="pointer-events-none absolute -right-2 bottom-2 w-24 text-coral md:w-32" />
        </div>
      </div>
    </section>
  );
}
