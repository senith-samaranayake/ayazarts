import Image from "next/image";
import { ClipReveal } from "@/components/motion/clip-reveal";
import { artist } from "@/data/artist";
import { ageOn, formatBirthDate } from "@/lib/format";

export function AboutIntro() {
  return (
    <section aria-labelledby="about-title" className="mx-auto grid max-w-7xl gap-12 px-5 pt-16 md:grid-cols-12 md:px-8 md:pt-24">
      <div className="md:col-span-5">
        <ClipReveal>
          <Image
            src="/assets/img/about.jpg"
            width={1200}
            height={1200}
            alt="Photograph of Ayaz Ekici"
            priority
            sizes="(min-width: 768px) 40vw, 100vw"
            className="h-auto w-full rounded-sm"
          />
        </ClipReveal>
      </div>

      <div className="md:col-span-6 md:col-start-7">
        <p className="text-sm uppercase tracking-[0.2em] text-muted">About</p>
        <h1 id="about-title" className="mt-3 font-display text-5xl leading-tight md:text-7xl">
          {artist.name}
        </h1>
        <p className="mt-4 font-display text-2xl font-medium text-muted">{artist.subline}</p>

        <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
          {artist.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-muted">Born</dt>
            <dd className="mt-1 text-ink">
              {formatBirthDate(artist.birthDate)}, {artist.birthplace}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Age</dt>
            <dd className="mt-1 text-ink">{ageOn(artist.birthDate)}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Based in</dt>
            <dd className="mt-1 text-ink">{artist.basedIn}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Availability</dt>
            <dd className="mt-1 text-ink">{artist.availability}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
