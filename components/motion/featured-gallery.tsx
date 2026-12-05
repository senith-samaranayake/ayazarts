import Image from "next/image";
import Link from "next/link";
import type { Artwork } from "@/data/artworks";
import { altText, formatSize } from "@/lib/artwork";
import { cn } from "@/lib/format";

const LAYOUT = [
  "md:col-span-7",
  "md:col-span-5 md:mt-24",
  "md:col-span-4",
  "md:col-span-4 md:-mt-10",
  "md:col-span-4 md:mt-6",
  "md:col-span-6 md:col-start-4 md:mt-4",
];

const BACKDROPS = ["bg-blush", "bg-muted-blue", "bg-beige"];

type FeaturedGalleryProps = {
  artworks: readonly Artwork[];
};

export function FeaturedGallery({ artworks }: FeaturedGalleryProps) {
  return (
    <ol className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12">
      {artworks.map((artwork, index) => (
        <li key={artwork.id} className={cn("group", LAYOUT[index % LAYOUT.length])}>
          <figure className="flex flex-col gap-5">
            <div className="relative">
              <div
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] transition-transform duration-500 group-hover:translate-x-5 group-hover:translate-y-5 motion-reduce:transition-none",
                  BACKDROPS[index % BACKDROPS.length],
                )}
              />
              <Image
                src={artwork.image.src}
                alt={altText(artwork)}
                width={artwork.image.width}
                height={artwork.image.height}
                sizes="(min-width: 768px) 45vw, 90vw"
                className="relative h-auto w-full rounded-[2rem] border-4 border-paper transition duration-500 group-hover:-rotate-1 motion-reduce:transition-none"
              />
            </div>

            <figcaption className="flex items-start justify-between gap-6">
              <div className="flex flex-col gap-1">
                <span className="font-display text-2xl font-semibold text-coral">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-2xl leading-tight font-semibold">{artwork.title}</span>
                <span className="text-sm text-muted-foreground">
                  {artwork.medium} · {formatSize(artwork)}
                </span>
              </div>
              <Link
                href={`/shop/${artwork.slug}`}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 self-end font-label text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                View artwork
                <span aria-hidden="true">→</span>
              </Link>
            </figcaption>
          </figure>
        </li>
      ))}
    </ol>
  );
}
