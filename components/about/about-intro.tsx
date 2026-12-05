import Image from "next/image";
import { ArchSketch, GeometricMark } from "@/components/illustrations/doodles";
import { artist } from "@/data/artist";

export function AboutIntro() {
  return (
    <section aria-labelledby="about-title" className="mx-auto grid max-w-7xl items-center gap-14 px-5 pt-14 pb-24 md:grid-cols-12 md:px-8 md:pt-20">
      <div className="flex flex-col gap-7 md:col-span-7">
        <p className="font-label text-sm font-semibold tracking-[0.3em] text-muted-foreground uppercase">About</p>
        <div>
          <p className="font-brush text-4xl text-coral -rotate-2">Hi there!</p>
          <h1 id="about-title" className="font-display text-[clamp(4.5rem,11vw,8.5rem)] leading-[0.82] font-extrabold uppercase text-balance">
            I&apos;m <span className="text-primary">Ayaz.</span>
          </h1>
        </div>
        <p className="font-display text-2xl font-semibold tracking-wide text-foreground uppercase">{artist.subline}</p>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">{artist.summary}</p>

        <ul className="flex flex-wrap gap-3">
          <li className="border border-primary px-4 py-2 font-label text-sm font-semibold tracking-wide uppercase">Born in {artist.birthplace}</li>
          <li className="bg-primary px-4 py-2 font-label text-sm font-semibold tracking-wide text-primary-foreground uppercase">{artist.basedIn}</li>
          <li className="bg-beige px-4 py-2 font-label text-sm font-semibold tracking-wide uppercase">{artist.availability}</li>
        </ul>
      </div>

      <div className="relative mx-auto w-full max-w-sm md:col-span-5 md:max-w-none">
        <ArchSketch className="pointer-events-none absolute -top-12 -right-6 hidden w-44 text-primary/40 md:block" />
        <GeometricMark className="pointer-events-none absolute -bottom-6 -left-6 size-20 text-coral" />
        <div className="relative">
          <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 bg-coral" />
          <div className="relative aspect-[4/5] overflow-hidden bg-surface">
            <Image
              src="/assets/img/about.jpg"
              alt={`Portrait of ${artist.name} beside one of his paintings`}
              fill
              priority
              sizes="(min-width: 768px) 35vw, 80vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
