import Image from "next/image";
import { ArrowDoodle, BrushUnderline, Flower } from "@/components/illustrations/doodles";
import { ButtonLink } from "@/components/ui/button-link";
import { artist } from "@/data/artist";

export function AboutTeaser() {
  const telephone = artist.phone.replace(/\s/g, "");

  return (
    <section aria-labelledby="about-teaser-title" className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 md:grid-cols-2 md:px-8">
      <div className="relative mx-auto w-full max-w-md">
        <Flower className="pointer-events-none absolute -top-10 -left-8 size-24 text-coral" />
        <div className="relative rotate-2 rounded-[2rem] border-8 border-paper bg-card p-3 shadow-[8px_8px_0_var(--muted-blue)]">
          <Image
            src="/assets/img/about.jpg"
            alt={`Portrait of ${artist.name}`}
            width={1200}
            height={1200}
            sizes="(min-width: 768px) 40vw, 90vw"
            className="h-auto w-full rounded-[1.4rem]"
          />
        </div>
        <ArrowDoodle className="pointer-events-none absolute -right-6 -bottom-10 w-24 text-primary md:w-28" />
      </div>

      <div className="flex flex-col gap-7">
        <p className="font-label text-sm font-medium tracking-[0.18em] text-muted-foreground uppercase">About the artist</p>
        <div className="relative w-fit">
          <h2 id="about-teaser-title" className="font-display text-7xl leading-none font-semibold text-primary md:text-8xl">
            Hello.
          </h2>
          <BrushUnderline className="absolute -bottom-3 left-0 h-3 w-full text-coral" />
        </div>
        <p className="font-display text-2xl leading-snug font-medium">{artist.summary}</p>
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
