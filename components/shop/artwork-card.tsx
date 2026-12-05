import Image from "next/image";
import Link from "next/link";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Artwork } from "@/data/artworks";
import { altText, formatSize, priceLabel } from "@/lib/artwork";

export function ArtworkCard({ artwork }: { artwork: Artwork }) {
  return (
    <article className="group flex flex-col gap-5">
      <Link
        href={`/shop/${artwork.slug}`}
        className="relative block overflow-hidden rounded-[2rem] bg-surface p-3 transition-transform duration-500 group-hover:-rotate-1 motion-reduce:transition-none"
      >
        <Image
          src={artwork.image.src}
          alt={altText(artwork)}
          width={artwork.image.width}
          height={artwork.image.height}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="h-auto w-full rounded-[1.5rem]"
        />
      </Link>

      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-display text-2xl leading-tight font-semibold">
            <Link href={`/shop/${artwork.slug}`} className="underline-offset-4 hover:underline">
              {artwork.title}
            </Link>
          </h2>
          <StatusBadge status={artwork.status} />
        </div>
        <p className="text-sm text-muted-foreground">
          {artwork.medium} · {formatSize(artwork)}
        </p>
        <p className="font-label text-base font-semibold text-primary">{priceLabel(artwork)}</p>
      </div>
    </article>
  );
}
