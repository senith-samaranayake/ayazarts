import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtworkCard } from "@/components/shop/artwork-card";
import { ArtworkDetails } from "@/components/shop/artwork-details";
import { MobileInquireBar } from "@/components/shop/mobile-inquire-bar";
import { ZoomableImage } from "@/components/shop/zoomable-image";
import { JsonLd } from "@/components/json-ld";
import { artist } from "@/data/artist";
import { artworks, getArtworkBySlug } from "@/data/artworks";
import { altText, formatSize } from "@/lib/artwork";
import { artworkJsonLd } from "@/lib/json-ld";

export const dynamicParams = false;

export function generateStaticParams() {
  return artworks.map((artwork) => ({ slug: artwork.slug }));
}

type ArtworkPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ArtworkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const artwork = getArtworkBySlug(slug);
  if (!artwork) return { title: "Artwork not found" };

  return {
    title: artwork.title,
    description: `${artwork.title}, ${artwork.medium}, ${formatSize(artwork)}. Inquire about this original by ${artist.name}.`,
    alternates: { canonical: `/shop/${artwork.slug}` },
    openGraph: {
      images: [{ url: artwork.image.src, alt: altText(artwork) }],
    },
  };
}

export default async function ArtworkPage({ params }: ArtworkPageProps) {
  const { slug } = await params;
  const artwork = getArtworkBySlug(slug);
  if (!artwork) notFound();

  const index = artworks.indexOf(artwork);
  const previous = artworks[(index - 1 + artworks.length) % artworks.length];
  const next = artworks[(index + 1) % artworks.length];
  const related = [...artworks.slice(index + 1), ...artworks.slice(0, index)].slice(0, 3);

  return (
    <>
      <JsonLd data={artworkJsonLd(artwork)} />

      <div className="mx-auto max-w-7xl px-5 pb-32 pt-10 md:px-8 md:pb-24 md:pt-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
            <li>
              <Link href="/shop" className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline">
                Shop
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              {artwork.title}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <ZoomableImage artwork={artwork} />
          </div>

          <div className="md:col-span-5">
            <h1 className="font-display text-5xl leading-tight md:text-6xl">{artwork.title}</h1>
            <p className="mt-3 text-muted">
              {artwork.medium} · {formatSize(artwork)}
            </p>
            <div className="mt-10">
              <ArtworkDetails artwork={artwork} previous={previous} next={next} />
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section aria-labelledby="related-title" className="mt-24 border-t border-line pt-16">
            <h2 id="related-title" className="font-display text-3xl md:text-4xl">
              More works
            </h2>
            <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.id}>
                  <ArtworkCard artwork={item} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <MobileInquireBar artwork={artwork} />
    </>
  );
}
