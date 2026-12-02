import Image from "next/image";
import Link from "next/link";
import type { Artwork } from "@/data/artworks";
import { altText, formatSize, priceLabel } from "@/lib/artwork";
import { ButtonLink } from "@/components/ui/button-link";
import { StatusBadge } from "@/components/ui/status-badge";

type ArtworkCardProps = {
  artwork: Artwork;
};

export function ArtworkCard({ artwork }: ArtworkCardProps) {
  const href = `/shop/${artwork.slug}`;

  return (
    <article data-reveal className="group flex flex-col">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block aspect-[4/5] overflow-hidden rounded-sm bg-surface">
        <Image
          src={artwork.image.src}
          fill
          alt={altText(artwork)}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
          className="object-contain transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </Link>

      <div className="mt-5 flex flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl leading-tight">
            <Link href={href} className="text-ink underline-offset-4 hover:underline">
              {artwork.title}
            </Link>
          </h3>
          <StatusBadge status={artwork.status} />
        </div>
        <p className="text-sm text-muted">
          {artwork.medium} · {formatSize(artwork)}
        </p>
        <div className="mt-auto flex items-center justify-between gap-4 pt-4">
          <p className="text-sm font-medium text-ink">{priceLabel(artwork)}</p>
          <ButtonLink href={`${href}#inquire`} variant="secondary" className="min-h-11 px-5">
            Inquire
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
