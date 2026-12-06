"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/gallery/lightbox";
import type { Artwork } from "@/data/artworks";
import { altText, filterArtworks, type GalleryFilterId, galleryFilters } from "@/lib/artwork";
import { cn } from "@/lib/format";

export function GalleryGrid({ artworks }: { artworks: Artwork[] }) {
  const [filter, setFilter] = useState<GalleryFilterId>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visible = filterArtworks(artworks, filter);

  function step(direction: 1 | -1) {
    setActiveIndex((current) => {
      if (current === null || visible.length === 0) return current;
      return (current + direction + visible.length) % visible.length;
    });
  }

  return (
    <div className="flex flex-col gap-12">
      <div role="group" aria-label="Filter artworks" className="flex flex-wrap gap-2">
        {galleryFilters().map((option) => {
          const pressed = filter === option.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => setFilter(option.id)}
              className={cn(
                "min-h-11 rounded-full border-2 px-5 text-sm font-semibold transition-colors",
                pressed ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary",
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
              onClick={() => setActiveIndex(index)}
              aria-label={`Open ${artwork.title} in a larger view`}
              className="group block w-full overflow-hidden rounded-[2rem] bg-card p-3 text-left transition-transform duration-500 hover:-translate-y-1 motion-reduce:transition-none"
            >
              <Image
                src={artwork.image.src}
                alt={altText(artwork)}
                width={artwork.image.width}
                height={artwork.image.height}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                className="h-auto w-full rounded-[1.5rem]"
              />
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        artworks={visible}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onStep={step}
      />
    </div>
  );
}
