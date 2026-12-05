import { AboutTeaser } from "@/components/home/about-teaser";
import { ClosingCta } from "@/components/home/closing-cta";
import { ExhibitionsTeaser } from "@/components/home/exhibitions-teaser";
import { Marquee } from "@/components/home/marquee";
import { StatsBand } from "@/components/home/stats-band";
import { FeaturedGallery } from "@/components/motion/featured-gallery";
import { Hero } from "@/components/motion/hero";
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
          <SectionHeading index="01" eyebrow="Selected works" title="Featured paintings" id="featured-title" />
          <ButtonLink href="/gallery" variant="outline">
            View the full gallery
          </ButtonLink>
        </div>
        <FeaturedGallery artworks={featuredArtworks} />
      </section>

      <AboutTeaser />
      <StatsBand />
      <ExhibitionsTeaser />
      <ClosingCta />
    </>
  );
}
