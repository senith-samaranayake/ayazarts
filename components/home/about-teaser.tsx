import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { artist } from "@/data/artist";

export function AboutTeaser() {
  const [introduction] = artist.bio;

  return (
    <section aria-labelledby="about-teaser-title" className="bg-accent text-accent-foreground">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:px-8 lg:grid-cols-12">
        <div className="mx-auto w-full max-w-md lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border-4 border-background bg-surface">
            <Image
              src="/assets/img/about.jpg"
              alt="Ayaz Ekici painting at an easel in a classroom studio"
              fill
              sizes="(min-width: 1024px) 35vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
          <SectionHeading eyebrow="About me" title="Who is Ayaz?" id="about-teaser-title" />
          <p className="text-lg leading-relaxed">{introduction}</p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/about">Read my story</ButtonLink>
            <ButtonLink href="/resume" variant="outline">
              Download CV
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
