import type { MetadataRoute } from "next";
import { artworks } from "@/data/artworks";
import { absoluteUrl } from "@/lib/site";

const STATIC_PATHS = ["/", "/about", "/gallery", "/shop", "/exhibitions", "/resume", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...STATIC_PATHS.map((path) => ({ url: absoluteUrl(path), lastModified })),
    ...artworks.map((artwork) => ({ url: absoluteUrl(`/shop/${artwork.slug}`), lastModified })),
  ];
}
