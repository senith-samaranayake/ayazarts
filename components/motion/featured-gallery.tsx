"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import type { Artwork } from "@/data/artworks";
import { altText, formatSize } from "@/lib/artwork";
import { gsap } from "@/lib/gsap";
import { DESKTOP_MOTION_QUERY } from "@/lib/motion";

type FeaturedGalleryProps = {
  artworks: Artwork[];
};

export function FeaturedGallery({ artworks }: FeaturedGalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  // Desktop with motion allowed: the section pins while the track scrolls sideways.
  // Smaller screens and reduced motion keep the native horizontal scroll-snap track.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const media = gsap.matchMedia();
    media.add(DESKTOP_MOTION_QUERY, () => {
      const travel = () => Math.max(0, track.scrollWidth - section.clientWidth);
      const tween = gsap.to(track, {
        x: () => -travel(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.6,
          start: "top top",
          end: () => `+=${travel()}`,
          invalidateOnRefresh: true,
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="featured-title"
      className="overflow-hidden border-t border-line py-20 md:flex md:h-svh md:flex-col md:justify-center md:py-0"
    >
      <div className="mx-auto mb-10 flex w-full max-w-7xl items-end justify-between gap-6 px-5 md:px-8">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-muted">Selected works</p>
          <h2 id="featured-title" className="mt-3 font-display text-4xl md:text-6xl">
            Featured paintings
          </h2>
        </div>
        <Link
          href="/gallery"
          className="hidden min-h-11 items-center text-sm font-medium text-ink underline underline-offset-8 md:inline-flex"
        >
          View the full gallery
        </Link>
      </div>

      <ul
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 md:snap-none md:overflow-visible md:px-[max(2rem,calc((100vw-80rem)/2+2rem))] md:pb-0 md:will-change-transform"
      >
        {artworks.map((artwork) => (
          <li key={artwork.id} className="shrink-0 snap-start">
            <Link href={`/shop/${artwork.slug}`} className="group block">
              <Image
                src={artwork.image.src}
                width={artwork.image.width}
                height={artwork.image.height}
                alt={altText(artwork)}
                sizes="(min-width: 768px) 40vh, 80vw"
                className="h-[min(60svh,34rem)] w-auto rounded-sm bg-surface transition-transform duration-500 group-hover:-translate-y-1 motion-reduce:transition-none"
              />
              <span className="mt-4 block font-display text-xl text-ink group-hover:underline group-hover:underline-offset-4">
                {artwork.title}
              </span>
              <span className="block text-sm text-muted">{formatSize(artwork)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
