"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/gallery/lightbox";
import type { Artwork } from "@/data/artworks";
import { altText, filterArtworks, formatSize, type GalleryFilterId } from "@/lib/artwork";
import { cn } from "@/lib/format";

const FILTERS: { id: GalleryFilterId; label: string }[] = [
  { id: "all", label: "All works" },
  { id: "vertical", label: "Vertical" },
  { id: "square", label: "Square" },
  { id: "large", label: "Large" },
];

type GalleryGridProps = {
  artworks: Artwork[];
};

export function GalleryGrid({ artworks }: GalleryGridProps) {
  const [filter, setFilter] = useState<GalleryFilterId>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const visible = filterArtworks(artworks, filter);

  return (
    <>
      <div role="group" aria-label="Filter artworks" className="mb-12 flex flex-wrap gap-3">
        {FILTERS.map((option) => {
          const pressed = filter === option.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => setFilter(option.id)}
              className={cn(
                "min-h-11 rounded-full border-2 px-5 font-label text-sm font-semibold transition-colors",
                pressed ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-blush",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <ul className="columns-1 gap-8 sm:columns-2 lg:columns-3">
        {visible.map((artwork, index) => (
          <li key={artwork.id} className="mb-8 break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Open ${artwork.title} (${formatSize(artwork)})`}
              className="group block w-full text-left"
            >
              <span className="block overflow-hidden rounded-[1.75rem] bg-surface p-2 transition-transform duration-500 group-hover:-rotate-1 motion-reduce:transition-none">
                <Image
                  src={artwork.image.src}
                  alt={altText(artwork)}
                  width={artwork.image.width}
                  height={artwork.image.height}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                  className="h-auto w-full rounded-[1.25rem]"
                />
              </span>
              <span className="mt-4 flex flex-col gap-1">
                <span className="font-display text-xl font-medium">{artwork.title}</span>
                <span className="text-sm text-muted-foreground">{formatSize(artwork)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {visible.length === 0 && <p className="text-muted-foreground">No works match this filter yet.</p>}

      <Lightbox artworks={visible} index={openIndex} onIndexChange={setOpenIndex} />
    </>
  );
}
