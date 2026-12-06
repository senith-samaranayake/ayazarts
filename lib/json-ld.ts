import { artist } from "@/data/artist";
import type { Artwork } from "@/data/artworks";
import { altText } from "@/lib/artwork";
import { absoluteUrl, SITE_URL } from "@/lib/site";

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: artist.name,
    url: SITE_URL,
    jobTitle: ["Visual Arts Teacher", "Painter", "Sculptor"],
    birthDate: artist.birthDate,
    birthPlace: artist.birthplace,
    email: `mailto:${artist.email}`,
    sameAs: artist.socials.map((social) => social.href),
    knowsLanguage: ["Turkish", "English"],
  };
}

export function artworkJsonLd(artwork: Artwork) {
  return {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: artwork.title,
    url: absoluteUrl(`/shop/${artwork.slug}`),
    image: absoluteUrl(artwork.image.src),
    description: altText(artwork),
    artMedium: artwork.medium,
    artform: "Painting",
    creator: { "@type": "Person", name: artist.name },
    width: { "@type": "QuantitativeValue", value: artwork.widthCm, unitCode: "CMT" },
    height: { "@type": "QuantitativeValue", value: artwork.heightCm, unitCode: "CMT" },
  };
}
