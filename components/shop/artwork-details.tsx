import Image from "next/image";
import Link from "next/link";
import { InquiryForm } from "@/components/inquiry/inquiry-form";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Artwork } from "@/data/artworks";
import { altText, formatSize, priceLabel } from "@/lib/artwork";
import { artworkMailtoUrl, artworkWhatsAppUrl } from "@/lib/inquiry";

export function ArtworkDetails({ artwork }: { artwork: Artwork }) {
  return (
    <article className="mx-auto grid max-w-7xl gap-12 px-5 pt-10 pb-32 md:px-8 md:pt-16 lg:grid-cols-12 lg:gap-16">
      <div className="overflow-hidden rounded-[2.5rem] bg-card p-4 lg:col-span-7">
        <Image
          src={artwork.image.src}
          alt={altText(artwork)}
          width={artwork.image.width}
          height={artwork.image.height}
          priority
          sizes="(min-width: 1024px) 55vw, 92vw"
          className="h-auto w-full rounded-[1.5rem]"
        />
      </div>

      <div className="flex flex-col gap-8 lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
        <Link href="/shop" className="inline-flex min-h-11 w-fit items-center font-semibold underline-offset-4 hover:underline">
          Back to the shop
        </Link>

        <div className="flex flex-col gap-4">
          <h1 className="font-display text-5xl leading-none font-extrabold text-balance md:text-6xl">{artwork.title}</h1>
          <StatusBadge status={artwork.status} className="w-fit" />
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-border py-6">
          <dt className="text-sm font-semibold text-muted-foreground">Medium</dt>
          <dd className="text-base">{artwork.medium}</dd>
          <dt className="text-sm font-semibold text-muted-foreground">Size</dt>
          <dd className="text-base">{formatSize(artwork)}</dd>
          <dt className="text-sm font-semibold text-muted-foreground">Price</dt>
          <dd className="font-display text-xl font-bold">{priceLabel(artwork)}</dd>
        </dl>

        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href={artworkWhatsAppUrl(artwork)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground transition-[filter] hover:brightness-95"
          >
            Inquire on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={artworkMailtoUrl(artwork)}
            className="inline-flex min-h-12 items-center rounded-full border-2 border-primary px-6 text-sm font-semibold transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Email about this work
          </a>
        </div>

        <section aria-labelledby="artwork-inquiry-title" className="flex flex-col gap-5 rounded-[2rem] bg-card p-6 md:p-8">
          <h2 id="artwork-inquiry-title" className="font-display text-2xl font-bold">
            Ask about this painting
          </h2>
          <InquiryForm kind="artwork" artworkSlug={artwork.slug} submitLabel="Send inquiry" />
        </section>
      </div>
    </article>
  );
}
