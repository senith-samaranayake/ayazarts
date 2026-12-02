import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { SectionHeading } from "@/components/section-heading";
import { artworks } from "@/data/artworks";
import { galleryIntro } from "@/data/copy";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Acrylic paintings by Ayaz Ekici. Filter by shape and open any work to view it larger.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-16 md:px-8 md:pt-24">
      <SectionHeading as="h1" id="gallery-title" eyebrow="Gallery" title="Acrylic paintings" description={galleryIntro} />
      <section aria-labelledby="gallery-title" className="mt-14">
        <GalleryGrid artworks={[...artworks]} />
      </section>
    </div>
  );
}
