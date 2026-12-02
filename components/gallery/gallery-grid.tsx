"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Lightbox } from "@/components/gallery/lightbox";
import type { Artwork } from "@/data/artworks";
import { altText, filterArtworks, formatSize, galleryFilters, type GalleryFilterId } from "@/lib/artwork";
import { cn } from "@/lib/format";

type GalleryGridProps = {
  artworks: Artwork[];
};

export function GalleryGrid({ artworks }: GalleryGridProps) {
  const [filter, setFilter] = useState<GalleryFilterId>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visible = useMemo(() => filterArtworks(artworks, filter), [artworks, filter]);

  const changeFilter = (next: GalleryFilterId) => {
    setFilter(next);
    setOpenIndex(null);
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Filter works by shape" className="flex flex-wrap gap-2">
          {galleryFilters().map((option) => {
            const pressed = filter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => changeFilter(option.id)}
                className={cn(
                  "min-h-11 rounded-full border px-5 text-sm transition-colors",
                  pressed ? "border-ink bg-ink text-paper" : "border-line text-ink hover:border-ink",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="ml-auto text-sm text-muted">
          {visible.length} {visible.length === 1 ? "work" : "works"}
        </p>
      </div>

      <ul className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3">
        {visible.map((artwork, index) => (
          <li key={artwork.id} className="mb-6 break-inside-avoid">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setOpenIndex(index)}
              className="group relative block w-full overflow-hidden rounded-sm text-left"
            >
              <Image
                src={artwork.image.src}
                width={artwork.image.width}
                height={artwork.image.height}
                alt={altText(artwork)}
                sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 92vw"
                className="h-auto w-full bg-surface transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
              />
              <span className="absolute inset-x-0 bottom-0 translate-y-full bg-ink/85 p-4 text-paper transition-transform duration-300 group-focus-visible:translate-y-0 group-hover:translate-y-0 motion-reduce:transition-none">
                <span className="block font-display text-lg">{artwork.title}</span>
                <span className="block text-sm opacity-80">{formatSize(artwork)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        items={visible}
        index={openIndex}
        onNavigate={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </>
  );
}
