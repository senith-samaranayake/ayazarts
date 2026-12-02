"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import type { Artwork } from "@/data/artworks";
import { altText, formatSize, statusLabel } from "@/lib/artwork";

const SWIPE_THRESHOLD_PX = 50;

type LightboxProps = {
  items: Artwork[];
  index: number | null;
  onNavigate: (index: number) => void;
  onClose: () => void;
};

// Native <dialog> supplies focus trapping, Escape to close and the inert page behind it.
export function Lightbox({ items, index, onNavigate, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swipeStartX = useRef<number | null>(null);
  const isOpen = index !== null;
  const artwork = index === null ? undefined : items[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const step = (delta: number) => {
    if (index === null || items.length === 0) return;
    onNavigate((index + delta + items.length) % items.length);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) dialogRef.current?.close();
  };

  const handlePointerUp = (event: PointerEvent<HTMLDialogElement>) => {
    if (swipeStartX.current === null) return;
    const deltaX = event.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(deltaX) > SWIPE_THRESHOLD_PX) step(deltaX < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={handleBackdropClick}
      onPointerDown={(event) => {
        swipeStartX.current = event.clientX;
      }}
      onPointerUp={handlePointerUp}
      aria-labelledby="lightbox-title"
      className="m-auto w-[min(96vw,72rem)] max-w-none bg-paper p-0 text-ink backdrop:bg-ink/85 open:flex open:flex-col"
    >
      {artwork && index !== null && (
        <>
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <p aria-live="polite" className="text-sm tabular-nums text-muted">
              {index + 1} of {items.length}
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="min-h-11 px-3 text-sm font-medium text-ink"
            >
              Close
            </button>
          </div>

          <div className="flex items-center justify-center bg-surface p-4 md:p-8">
            <Image
              key={artwork.id}
              src={artwork.image.src}
              width={artwork.image.width}
              height={artwork.image.height}
              alt={altText(artwork)}
              sizes="96vw"
              className="h-auto max-h-[66svh] w-auto max-w-full"
            />
          </div>

          <div className="flex flex-col gap-5 p-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id="lightbox-title" className="font-display text-3xl">
                {artwork.title}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {artwork.medium} · {formatSize(artwork)} · {statusLabel(artwork.status)}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                className="min-h-11 rounded-sm border border-line px-5 text-sm font-medium hover:border-ink"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="min-h-11 rounded-sm border border-line px-5 text-sm font-medium hover:border-ink"
              >
                Next
              </button>
              <Link
                href={`/shop/${artwork.slug}#inquire`}
                className="inline-flex min-h-11 items-center rounded-sm bg-accent px-5 text-sm font-medium text-on-accent hover:bg-accent-2"
              >
                Inquire
              </Link>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
