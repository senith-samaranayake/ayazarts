import Image from "next/image";
import { ArchSketch } from "@/components/illustrations/doodles";
import { ButtonLink } from "@/components/ui/button-link";
import { artist } from "@/data/artist";

export function AboutTeaser() {
  const telephone = artist.phone.replace(/\s/g, "");

  return (
    <section
      aria-labelledby="about-teaser-title"
      className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 md:grid-cols-2 md:px-8"
    >
      <div className="relative mx-auto w-full max-w-md">
        <ArchSketch className="pointer-events-none absolute -top-14 -right-8 w-32 text-primary/40" />
        <div className="relative">
          <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 bg-primary" />
          <div className="relative aspect-[4/5] overflow-hidden bg-surface">
            <Image
              src="/assets/img/about.jpg"
              alt={`${artist.name} beside one of his portrait paintings on an easel`}
              fill
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-7">
        <p className="font-label text-sm font-semibold tracking-[0.3em] text-muted-foreground uppercase">
          About the artist
        </p>
        <div>
          <p className="font-brush text-4xl text-coral -rotate-2">Hello!</p>
          <h2 id="about-teaser-title" className="font-display text-[clamp(4rem,9vw,7rem)] leading-[0.85] font-extrabold uppercase">
            I&apos;m <span className="text-primary">Ayaz.</span>
          </h2>
        </div>
        <p className="font-display text-2xl leading-snug font-semibold text-foreground">{artist.summary}</p>
        <p className="text-base leading-relaxed text-muted-foreground">{artist.bio[0]}</p>

        <ul className="flex flex-col gap-2 text-base">
          <li>
            <a className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href={`mailto:${artist.email}`}>
              {artist.email}
            </a>
          </li>
          <li>
            <a className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href={`tel:${telephone}`}>
              {artist.phone}
            </a>
          </li>
        </ul>

        <div>
          <ButtonLink href="/about" variant="outline">
            Read the full story
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
