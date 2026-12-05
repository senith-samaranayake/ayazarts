import Image from "next/image";
import { Flower, LoopCircle } from "@/components/illustrations/doodles";
import { artist } from "@/data/artist";

export function AboutIntro() {
  return (
    <section aria-labelledby="about-title" className="mx-auto grid max-w-7xl items-center gap-14 px-5 pt-14 pb-24 md:grid-cols-12 md:px-8 md:pt-20">
      <div className="flex flex-col gap-7 md:col-span-7">
        <p className="font-label text-sm font-medium tracking-[0.18em] text-muted-foreground uppercase">About</p>
        <h1 id="about-title" className="font-display text-6xl leading-[0.95] font-semibold text-balance md:text-8xl">
          Hi, I&apos;m <span className="text-primary">Ayaz.</span>
        </h1>
        <p className="font-display text-2xl font-medium text-foreground">{artist.subline}</p>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">{artist.summary}</p>

        <ul className="flex flex-wrap gap-3">
          <li className="rounded-full bg-blush px-4 py-2 font-label text-sm font-semibold">Born in {artist.birthplace}</li>
          <li className="rounded-full bg-muted-blue px-4 py-2 font-label text-sm font-semibold text-primary">{artist.basedIn}</li>
          <li className="rounded-full bg-beige px-4 py-2 font-label text-sm font-semibold">{artist.availability}</li>
        </ul>
      </div>

      <div className="relative mx-auto w-full max-w-sm md:col-span-5 md:max-w-none">
        <LoopCircle className="pointer-events-none absolute -top-8 -right-6 hidden w-48 text-coral md:block" />
        <Flower className="pointer-events-none absolute -bottom-6 -left-6 size-20 text-primary" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2.5rem] border-8 border-paper bg-surface shadow-[10px_10px_0_var(--blush)]">
          <Image
            src="/assets/img/about.jpg"
            alt={`Portrait of ${artist.name}`}
            width={1200}
            height={1200}
            priority
            sizes="(min-width: 768px) 35vw, 80vw"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
