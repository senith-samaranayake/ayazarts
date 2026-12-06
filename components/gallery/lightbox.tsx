"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type KeyboardEvent } from "react";
import type { Artwork } from "@/data/artworks";
import { altText, formatSize } from "@/lib/artwork";

type LightboxProps = {
  artworks: Artwork[];
  index: number | null;
  onClose: () => void;
  onStep: (direction: 1 | -1) => void;
};

export function Lightbox({ artworks, index, onClose, onStep }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const artwork = index === null ? undefined : artworks[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (artwork && !dialog.open) dialog.showModal();
    if (!artwork && dialog.open) dialog.close();
  }, [artwork]);

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowRight") onStep(1);
    if (event.key === "ArrowLeft") onStep(-1);
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      aria-label="Artwork preview"
      className="m-auto w-[min(96vw,60rem)] rounded-[2rem] bg-background p-0 text-foreground backdrop:bg-primary/70"
    >
      {artwork && (
        <div className="flex flex-col gap-6 p-5 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <p className="font-display text-2xl font-bold">{artwork.title}</p>
              <p className="text-sm text-muted-foreground">
                {artwork.medium} · {formatSize(artwork)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex min-h-11 items-center rounded-full border-2 border-primary px-5 text-sm font-semibold hover:bg-primary hover:text-primary-foreground"
            >
              Close<span className="sr-only"> preview</span>
            </button>
          </div>

          <div className="flex justify-center overflow-hidden rounded-[1.5rem] bg-surface p-3">
            <Image
              src={artwork.image.src}
              alt={altText(artwork)}
              width={artwork.image.width}
              height={artwork.image.height}
              sizes="90vw"
              className="h-auto max-h-[62dvh] w-auto max-w-full rounded-xl"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onStep(-1)}
                className="min-h-11 rounded-full border-2 border-border px-5 text-sm font-semibold hover:border-primary"
              >
                Previous<span className="sr-only"> artwork</span>
              </button>
              <button
                type="button"
                onClick={() => onStep(1)}
                className="min-h-11 rounded-full border-2 border-border px-5 text-sm font-semibold hover:border-primary"
              >
                Next<span className="sr-only"> artwork</span>
              </button>
            </div>
            <Link
              href={`/shop/${artwork.slug}`}
              className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground"
            >
              Inquire about this work
            </Link>
          </div>
        </div>
      )}
    </dialog>
  );
}
