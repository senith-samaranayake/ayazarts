import type { Artwork } from "@/data/artworks";
import { priceLabel } from "@/lib/artwork";
import { artworkWhatsAppUrl } from "@/lib/inquiry";

export function MobileInquireBar({ artwork }: { artwork: Artwork }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-border bg-background/95 p-4 backdrop-blur-md md:hidden">
      <div className="flex items-center justify-between gap-4">
        <p className="min-w-0 font-display text-lg font-semibold">
          <span className="block truncate">{artwork.title}</span>
          <span className="block font-label text-sm font-semibold text-primary">{priceLabel(artwork)}</span>
        </p>
        <a
          href={artworkWhatsAppUrl(artwork)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 shrink-0 items-center rounded-full bg-coral px-6 font-label text-sm font-semibold text-on-coral"
        >
          Inquire
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
