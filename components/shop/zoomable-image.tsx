"use client";

import Image from "next/image";
import { useState } from "react";
import type { Artwork } from "@/data/artworks";
import { altText } from "@/lib/artwork";
import { cn } from "@/lib/format";

type ZoomableImageProps = {
  artwork: Artwork;
};

// Zoom widens the image past its container. The container scrolls, so the detail can be panned with native scrolling.
export function ZoomableImage({ artwork }: ZoomableImageProps) {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <figure>
      <div className={cn("overflow-auto rounded-sm bg-surface", isZoomed && "max-h-[80svh]")}>
        <Image
          src={artwork.image.src}
          width={artwork.image.width}
          height={artwork.image.height}
          alt={altText(artwork)}
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
          className={cn("h-auto max-w-none", isZoomed ? "w-[160%]" : "w-full")}
        />
      </div>
      <button
        type="button"
        aria-pressed={isZoomed}
        onClick={() => setIsZoomed((zoomed) => !zoomed)}
        className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-ink underline underline-offset-4"
      >
        {isZoomed ? "Zoom out" : "Zoom in"}
      </button>
    </figure>
  );
}
