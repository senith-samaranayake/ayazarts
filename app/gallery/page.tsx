import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { SectionHeading } from "@/components/section-heading";
import { artworks } from "@/data/artworks";
import { galleryIntro } from "@/data/copy";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Acrylic paintings by Ayaz Ekici, filterable by shape and size.",
};

export default function GalleryPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-12 pb-24 md:px-8 md:pt-16">
      <div className="mb-14 flex flex-col gap-6">
        <SectionHeading
          level="h1"
          eyebrow="Gallery"
          title={
            <>
              Acrylic <span className="bg-accent px-2">paintings.</span>
            </>
          }
        />
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{galleryIntro}</p>
      </div>
      <GalleryGrid artworks={artworks} />
    </section>
  );
}
