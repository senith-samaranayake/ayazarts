import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Artwork } from "@/data/artworks";
import { altText, formatSize, priceLabel } from "@/lib/artwork";
import { artworkMailtoUrl, artworkWhatsAppUrl } from "@/lib/inquiry";

export function ArtworkDetails({ artwork }: { artwork: Artwork }) {
  return (
    <article className="mx-auto grid max-w-7xl items-start gap-12 px-5 pt-10 pb-28 md:grid-cols-12 md:gap-16 md:px-8 md:pt-16 md:pb-24">
      <div className="relative md:col-span-7">
        <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem] bg-blush" aria-hidden="true" />
        <Image
          src={artwork.image.src}
          alt={altText(artwork)}
          width={artwork.image.width}
          height={artwork.image.height}
          priority
          sizes="(min-width: 768px) 55vw, 92vw"
          className="relative h-auto w-full rounded-[2.5rem] border-4 border-paper"
        />
      </div>

      <div className="flex flex-col gap-7 md:col-span-5 md:sticky md:top-28">
        <Link href="/shop" className="inline-flex min-h-11 w-fit items-center font-label text-sm font-semibold text-primary underline-offset-4 hover:underline">
          ← Back to the shop
        </Link>

        <div className="flex flex-col gap-4">
          <h1 className="font-display text-5xl leading-[1] font-semibold text-balance md:text-6xl">{artwork.title}</h1>
          <StatusBadge status={artwork.status} className="w-fit" />
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-base">
          <dt className="font-label text-sm font-semibold text-muted-foreground">Medium</dt>
          <dd>{artwork.medium}</dd>
          <dt className="font-label text-sm font-semibold text-muted-foreground">Size</dt>
          <dd>{formatSize(artwork)}</dd>
          <dt className="font-label text-sm font-semibold text-muted-foreground">Price</dt>
          <dd className="font-semibold text-primary">{priceLabel(artwork)}</dd>
        </dl>

        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={artworkWhatsAppUrl(artwork)} variant="coral" external>
            Inquire on WhatsApp
          </ButtonLink>
          <a
            href={artworkMailtoUrl(artwork)}
            className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-primary px-6 font-label text-sm font-semibold text-primary hover:bg-blush"
          >
            Inquire by email
          </a>
        </div>
      </div>
    </article>
  );
}
