"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import type { ArtworkImage } from "@/data/artworks";
import { gsap } from "@/lib/gsap";
import { EASE_OUT, motionAllowed } from "@/lib/motion";

type HeroProps = {
  eyebrow: string;
  name: string;
  subline: string;
  image: ArtworkImage;
  imageAlt: string;
  children: ReactNode;
};

export function Hero({ eyebrow, name, subline, image, imageAlt, children }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !motionAllowed()) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-word", { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.09 });
      gsap.from(".hero-frame", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.4, ease: "expo.out", delay: 0.2 });
      gsap.from(".hero-fade", { opacity: 0, y: 24, duration: 0.9, ease: EASE_OUT, stagger: 0.08, delay: 0.6 });
      gsap.to(".hero-image", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const words = name.split(" ");

  return (
    <section
      ref={rootRef}
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-12 md:grid-cols-12 md:gap-10 md:px-8 md:py-20"
    >
      <div className="md:col-span-7">
        <p className="hero-fade text-sm uppercase tracking-[0.2em] text-muted">{eyebrow}</p>
        <h1
          id="hero-title"
          className="mt-6 font-display text-[clamp(3.5rem,12vw,11rem)] font-extrabold leading-[0.84] tracking-[-0.045em] text-ink"
        >
          {words.map((word) => (
            <span key={word} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-top last:mr-0">
              <span className="hero-word inline-block">{word}</span>
            </span>
          ))}
        </h1>
        <p className="hero-fade mt-6 font-display text-2xl font-medium text-muted md:text-3xl">{subline}</p>
        <div className="hero-fade mt-10 flex flex-wrap gap-3">{children}</div>
      </div>

      <div className="relative md:col-span-5 md:mb-4 md:mr-4">
        <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 bg-accent" />
        <div className="hero-frame relative overflow-hidden bg-surface">
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            alt={imageAlt}
            priority
            sizes="(min-width: 768px) 40vw, 92vw"
            className="hero-image h-auto w-full scale-[1.08]"
          />
        </div>
      </div>
    </section>
  );
}
