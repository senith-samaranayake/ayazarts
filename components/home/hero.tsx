import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { artist } from "@/data/artist";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-7xl gap-14 px-5 pt-10 pb-20 md:px-8 md:pt-16 lg:grid-cols-12 lg:items-center"
    >
      <div className="flex flex-col gap-8 lg:col-span-6">
        <p className="animate-fade-up inline-flex w-fit items-center gap-3 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-accent" />
          {artist.tagline}
        </p>

        <div className="flex flex-col gap-4">
          <h1
            id="hero-title"
            className="animate-fade-up font-display text-6xl leading-[0.95] font-extrabold text-balance md:text-8xl"
          >
            I&apos;m{" "}
            <span className="inline-block rounded-2xl bg-accent px-3 leading-[1.1]">
              {artist.name.split(" ")[0]}.
            </span>
          </h1>
          <p className="animate-fade-up font-display text-2xl font-semibold md:text-3xl">{artist.subline}</p>
        </div>

        <p className="animate-fade-up max-w-xl text-lg leading-relaxed text-muted-foreground">{artist.summary}</p>

        <div className="animate-fade-up flex flex-col gap-4 sm:flex-row">
          <ButtonLink href="/gallery">View the portfolio</ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Commission a piece
          </ButtonLink>
        </div>

        <dl className="grid grid-cols-3 gap-6 border-t border-border pt-8">
          {artist.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <dt className="text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="font-display text-4xl font-bold">
                {stat.value}
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative lg:col-span-6">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-surface md:aspect-[5/6]">
          <Image
            src="/assets/img/hhhh.jpg"
            alt="Ayaz Ekici smiling in his studio, holding a painter's palette beside a large blue poppy painting"
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 92vw"
            className="object-cover"
          />
        </div>

        <ul aria-label="Mediums" className="absolute bottom-6 left-4 flex max-w-[80%] flex-wrap gap-2 md:left-6">
          {artist.mediums.map((medium) => (
            <li key={medium} className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
              {medium}
            </li>
          ))}
        </ul>

        <Link
          href="/contact"
          aria-label="Commission Ayaz. Enquire about a piece"
          className="absolute -top-6 -right-4 flex size-32 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform hover:scale-105 motion-reduce:transition-none md:-right-6"
        >
          <svg aria-hidden="true" viewBox="0 0 120 120" className="animate-spin-slow absolute inset-0 size-full">
            <defs>
              <path id="hero-badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
            </defs>
            <text className="fill-current text-[10px] font-bold tracking-[0.22em]">
              <textPath href="#hero-badge-circle">COMMISSION · ENQUIRE · PAINTINGS · </textPath>
            </text>
          </svg>
          <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
