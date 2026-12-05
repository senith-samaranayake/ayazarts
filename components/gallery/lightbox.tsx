"use client";

import Image from "next/image";
import Link from "next/link";
import type { KeyboardEvent } from "react";
import { useEffect, useRef } from "react";
import type { Artwork } from "@/data/artworks";
import { altText, formatSize } from "@/lib/artwork";
import { artworkWhatsAppUrl } from "@/lib/inquiry";

type LightboxProps = {
  artworks: Artwork[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
};

export function Lightbox({ artworks, index, onIndexChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const artwork = index !== null ? artworks[index] : undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (artwork && !dialog.open) dialog.showModal();
    if (!artwork && dialog.open) dialog.close();
  }, [artwork]);

  if (index === null || !artwork) {
    return <dialog ref={dialogRef} onClose={() => onIndexChange(null)} aria-label="Artwork viewer" />;
  }

  const hasPrevious = index > 0;
  const hasNext = index < artworks.length - 1;

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "ArrowLeft" && hasPrevious) onIndexChange(index - 1);
    if (event.key === "ArrowRight" && hasNext) onIndexChange(index + 1);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={() => onIndexChange(null)}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
      aria-label={artwork.title}
      className="m-auto max-h-[92dvh] w-[min(96vw,64rem)] overflow-visible rounded-[2rem] bg-background p-0 text-foreground backdrop:bg-primary/60"
    >
      <div className="flex max-h-[92dvh] flex-col gap-6 overflow-y-auto p-5 md:p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="font-label text-sm font-semibold text-muted-foreground">
            {index + 1} / {artworks.length}
          </p>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="min-h-11 rounded-full border-2 border-primary px-5 font-label text-sm font-semibold text-primary hover:bg-blush"
          >
            Close
          </button>
        </div>

        <Image
          src={artwork.image.src}
          alt={altText(artwork)}
          width={artwork.image.width}
          height={artwork.image.height}
          sizes="(min-width: 1024px) 60vw, 92vw"
          className="mx-auto h-auto max-h-[60dvh] w-auto max-w-full rounded-[1.5rem]"
        />

        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-1">
            <p className="font-display text-3xl font-semibold">{artwork.title}</p>
            <p className="text-base text-muted-foreground">
              {artwork.medium} · {formatSize(artwork)}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onIndexChange(index - 1)}
              disabled={!hasPrevious}
              className="min-h-11 rounded-full border-2 border-border px-5 font-label text-sm font-semibold disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => onIndexChange(index + 1)}
              disabled={!hasNext}
              className="min-h-11 rounded-full border-2 border-border px-5 font-label text-sm font-semibold disabled:opacity-40"
            >
              Next
            </button>
            <Link
              href={`/shop/${artwork.slug}`}
              className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 font-label text-sm font-semibold text-primary-foreground"
            >
              View details
            </Link>
            <a
              href={artworkWhatsAppUrl(artwork)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-full bg-coral px-5 font-label text-sm font-semibold text-on-coral"
            >
              Inquire
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
