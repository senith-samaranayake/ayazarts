import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { artworks } from "@/data/artworks";
import { galleryIntro } from "@/data/copy";

export const metadata: Metadata = {
  title: "Gallery",
  description: galleryIntro,
};

export default function GalleryPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-14 pb-24 md:px-8 md:pt-20">
      <header className="mb-14 flex max-w-3xl flex-col gap-6">
        <p className="font-label text-sm font-medium tracking-[0.18em] text-muted-foreground uppercase">Gallery</p>
        <h1 className="font-display text-6xl leading-[0.95] font-semibold text-balance md:text-8xl">
          Acrylic <span className="text-coral">paintings</span>
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">{galleryIntro}</p>
      </header>

      <GalleryGrid artworks={artworks} />
    </section>
  );
}
