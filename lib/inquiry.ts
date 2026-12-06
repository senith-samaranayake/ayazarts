import { artist } from "@/data/artist";
import type { Artwork } from "@/data/artworks";
import { formatSize } from "@/lib/artwork";

export function artworkWhatsAppUrl(artwork: Artwork): string {
  const text = `Hi Ayaz, I'm interested in "${artwork.title}" (${formatSize(artwork)}).`;
  return `${artist.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

export function artworkMailtoUrl(artwork: Artwork): string {
  const subject = `Inquiry: ${artwork.title}`;
  const body = `Hello Ayaz,\n\nI'm interested in "${artwork.title}" (${formatSize(artwork)}). Could you let me know availability and next steps?\n\nThank you.`;
  return `mailto:${artist.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function commissionWhatsAppUrl(): string {
  const text = "Hi Ayaz, I'd like to talk about a commission.";
  return `${artist.whatsappUrl}?text=${encodeURIComponent(text)}`;
}
