import type { Artwork } from "@/data/artworks";
import { priceLabel } from "@/lib/artwork";
import { artworkWhatsAppUrl } from "@/lib/inquiry";

export function MobileInquireBar({ artwork }: { artwork: Artwork }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 p-4 backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="flex min-w-0 flex-col">
          <p className="truncate font-display text-lg font-bold">{artwork.title}</p>
          <p className="text-sm font-semibold">{priceLabel(artwork)}</p>
        </div>
        <a
          href={artworkWhatsAppUrl(artwork)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 shrink-0 items-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground"
        >
          Inquire
          <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
