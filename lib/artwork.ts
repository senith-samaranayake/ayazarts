import { artist } from "@/data/artist";
import type { Artwork, ArtworkStatus } from "@/data/artworks";

export type Orientation = "vertical" | "square" | "horizontal";
export type GalleryFilterId = "all" | "vertical" | "square" | "large";

export function formatSize(artwork: Pick<Artwork, "widthCm" | "heightCm">): string {
  return `${artwork.widthCm} × ${artwork.heightCm} cm`;
}

export function orientationOf(artwork: Pick<Artwork, "widthCm" | "heightCm">): Orientation {
  if (artwork.widthCm === artwork.heightCm) return "square";
  return artwork.heightCm > artwork.widthCm ? "vertical" : "horizontal";
}

export function isLargeWork(artwork: Pick<Artwork, "widthCm" | "heightCm">): boolean {
  return Math.max(artwork.widthCm, artwork.heightCm) >= 100;
}

const GALLERY_FILTERS: { id: GalleryFilterId; label: string; matches: (artwork: Artwork) => boolean }[] = [
  { id: "all", label: "All", matches: () => true },
  { id: "vertical", label: "Vertical", matches: (artwork) => orientationOf(artwork) === "vertical" },
  { id: "square", label: "Square", matches: (artwork) => orientationOf(artwork) === "square" },
  { id: "large", label: "Large", matches: isLargeWork },
];

export function galleryFilters() {
  return GALLERY_FILTERS;
}

export function filterArtworks(artworks: Artwork[], filter: GalleryFilterId): Artwork[] {
  const match = GALLERY_FILTERS.find((option) => option.id === filter);
  return match ? artworks.filter(match.matches) : artworks;
}

const STATUS_LABELS: Record<ArtworkStatus, string> = {
  available: "Available",
  sold: "Sold",
  reserved: "Reserved",
};

export function statusLabel(status: ArtworkStatus): string {
  return STATUS_LABELS[status];
}

export function priceLabel(artwork: Pick<Artwork, "price" | "currency">): string {
  if (artwork.price === undefined) return "Price on request";
  return `${artwork.currency} ${artwork.price.toLocaleString("en-US")}`;
}

export function altText(artwork: Pick<Artwork, "title">): string {
  return `Acrylic painting "${artwork.title}" by ${artist.name}`;
}
