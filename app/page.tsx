import type { Metadata } from "next";
import Link from "next/link";
import { AboutTeaser } from "@/components/home/about-teaser";
import { CommissionBand } from "@/components/home/commission-band";
import { ExhibitionsTeaser } from "@/components/home/exhibitions-teaser";
import { JourneyStrip } from "@/components/home/journey-strip";
import { Marquee } from "@/components/home/marquee";
import { FeaturedGallery } from "@/components/motion/featured-gallery";
import { Hero } from "@/components/motion/hero";
import { JsonLd } from "@/components/json-ld";
import { ButtonLink } from "@/components/ui/button-link";
import { artist } from "@/data/artist";
import { featuredArtworks } from "@/data/artworks";
import { altText } from "@/lib/artwork";
import { personJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: { absolute: `${artist.name} · Painter, Sculptor & Visual Arts Teacher` },
  description:
    "Acrylic paintings, sculpture and visual arts teaching by Ayaz Ekici, based in Abu Dhabi. View the gallery, shop originals and commission a piece.",
  alternates: { canonical: "/" },
};

const MARQUEE_ITEMS = ["Acrylic", "Oil", "Mural", "Sculpture", "Graffiti"];

export default function HomePage() {
  const [heroArtwork] = featuredArtworks;

  return (
    <>
      <JsonLd data={personJsonLd()} />

      <Hero
        eyebrow={artist.basedIn}
        name={artist.name}
        subline={artist.subline}
        image={heroArtwork.image}
        imageAlt={altText(heroArtwork)}
      >
        <ButtonLink href="/gallery">View the gallery</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">
          Commission a piece
        </ButtonLink>
      </Hero>

      <Marquee items={MARQUEE_ITEMS} />

      <FeaturedGallery artworks={featuredArtworks} />

      <AboutTeaser />

      <JourneyStrip />

      <ExhibitionsTeaser />

      <CommissionBand />

      <p className="sr-only">
        Looking for originals? Visit the <Link href="/shop">shop</Link>.
      </p>
    </>
  );
}
