import { FeaturedWorks } from "@/components/home/featured-works";
import { Hero } from "@/components/home/hero";
import { AboutTeaser } from "@/components/home/about-teaser";
import { ClosingCta } from "@/components/home/closing-cta";
import { ExhibitionsTeaser } from "@/components/home/exhibitions-teaser";
import { Marquee } from "@/components/home/marquee";
import { StatsBand } from "@/components/home/stats-band";
import { JsonLd } from "@/components/json-ld";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { featuredArtworks } from "@/data/artworks";
import { personJsonLd } from "@/lib/json-ld";

export default function HomePage() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <Hero />
      <Marquee />

      <section aria-labelledby="featured-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Selected works"
            title={
              <>
                A journey through <span className="bg-accent px-2">colour</span>
              </>
            }
            id="featured-title"
          />
          <ButtonLink href="/gallery" variant="outline">
            View the full gallery
          </ButtonLink>
        </div>
        <FeaturedWorks artworks={featuredArtworks} />
      </section>

      <AboutTeaser />
      <StatsBand />
      <ExhibitionsTeaser />
      <ClosingCta />
    </>
  );
}
