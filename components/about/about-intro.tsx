import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { artist } from "@/data/artist";
import { journey } from "@/data/copy";

export function AboutIntro() {
  return (
    <section aria-labelledby="about-title" className="mx-auto max-w-7xl px-5 pt-12 pb-24 md:px-8 md:pt-16">
      <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
        <div className="flex flex-col gap-10 lg:col-span-6">
          <SectionHeading
            level="h1"
            eyebrow="About"
            title={
              <>
                Painter, sculptor and <span className="bg-accent px-2">teacher.</span>
              </>
            }
            id="about-title"
          />
          <p className="text-xl leading-relaxed">{artist.summary}</p>

          <ol aria-label="Life and career timeline" className="flex flex-col gap-4 border-l-2 border-border pl-6">
            {journey.map((item) => (
              <li key={item.year} className="grid grid-cols-[5rem_1fr] gap-4">
                <span className="font-display text-xl font-bold">{item.year}</span>
                <span className="text-base">{item.label}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-surface">
            <Image
              src="/assets/img/about.jpg"
              alt="Ayaz Ekici painting a colourful portrait on an easel"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 92vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-8 border-t border-border pt-12 md:grid-cols-2">
        {artist.bio.map((paragraph) => (
          <p key={paragraph} className="text-base leading-relaxed text-muted-foreground">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
