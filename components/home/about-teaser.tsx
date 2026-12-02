import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { ClipReveal } from "@/components/motion/clip-reveal";
import { CountUp } from "@/components/motion/count-up";
import { SectionHeading } from "@/components/section-heading";
import { artist } from "@/data/artist";

export function AboutTeaser() {
  return (
    <section aria-labelledby="about-teaser-title" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-12 md:px-8">
      <div className="md:col-span-5">
        <ClipReveal>
          <Image
            src="/assets/img/about.jpg"
            width={1200}
            height={1200}
            alt="Photograph of Ayaz Ekici"
            sizes="(min-width: 768px) 40vw, 100vw"
            className="h-auto w-full rounded-sm"
          />
        </ClipReveal>
      </div>

      <div className="md:col-span-6 md:col-start-7">
        <SectionHeading id="about-teaser-title" eyebrow="About the artist" title={artist.name} />
        <p className="mt-6 text-lg leading-relaxed text-muted">{artist.summary}</p>

        <dl className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
          {artist.stats.map((stat) => (
            <div key={stat.label}>
              <dd>
                <CountUp to={stat.value} suffix={stat.suffix} />
              </dd>
              <dt className="mt-2 text-sm text-muted">{stat.label}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-10">
          <ButtonLink href="/about" variant="ghost">
            Read the full story
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
