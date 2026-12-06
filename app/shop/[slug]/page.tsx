import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArtworkDetails } from "@/components/shop/artwork-details";
import { MobileInquireBar } from "@/components/shop/mobile-inquire-bar";
import { JsonLd } from "@/components/json-ld";
import { artworks, getArtworkBySlug } from "@/data/artworks";
import { formatSize } from "@/lib/artwork";
import { artworkJsonLd } from "@/lib/json-ld";

type ArtworkPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return artworks.map((artwork) => ({ slug: artwork.slug }));
}

export async function generateMetadata({ params }: ArtworkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const artwork = getArtworkBySlug(slug);
  if (!artwork) return { title: "Artwork not found" };

  return {
    title: artwork.title,
    description: `${artwork.title}, ${artwork.medium.toLowerCase()}, ${formatSize(artwork)}.`,
    openGraph: { images: [artwork.image.src] },
  };
}

export default async function ArtworkPage({ params }: ArtworkPageProps) {
  const { slug } = await params;
  const artwork = getArtworkBySlug(slug);
  if (!artwork) notFound();

  return (
    <>
      <JsonLd data={artworkJsonLd(artwork)} />
      <ArtworkDetails artwork={artwork} />
      <MobileInquireBar artwork={artwork} />
    </>
  );
}
