import Image from "next/image";
import Link from "next/link";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Artwork } from "@/data/artworks";
import { altText, formatSize } from "@/lib/artwork";
import { cn } from "@/lib/format";

const STAGGER = ["lg:-rotate-2", "lg:translate-y-12 lg:rotate-1", "lg:rotate-2"];

export function FeaturedWorks({ artworks }: { artworks: Artwork[] }) {
  return (
    <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
      {artworks.map((artwork, index) => (
        <li key={artwork.id} className={cn("flex", STAGGER[index % STAGGER.length])}>
          <Link
            href={`/shop/${artwork.slug}`}
            className="group flex w-full flex-col gap-4 rounded-[2rem] bg-card p-4 shadow-sm transition-transform duration-500 hover:-translate-y-1 motion-reduce:transition-none"
          >
            <span className="block overflow-hidden rounded-[1.5rem] bg-surface">
              <Image
                src={artwork.image.src}
                alt={altText(artwork)}
                width={artwork.image.width}
                height={artwork.image.height}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                className="h-auto w-full"
              />
            </span>
            <span className="flex items-start justify-between gap-4 px-2 pb-2">
              <span className="flex flex-col gap-1">
                <span className="font-display text-xl font-bold">{artwork.title}</span>
                <span className="text-sm text-muted-foreground">
                  {artwork.medium} · {formatSize(artwork)}
                </span>
              </span>
              <StatusBadge status={artwork.status} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
