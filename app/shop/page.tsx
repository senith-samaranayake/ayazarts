import type { Metadata } from "next";
import { ArtworkCard } from "@/components/shop/artwork-card";
import { CommissionSteps } from "@/components/shop/commission-steps";
import { ShopFaq } from "@/components/shop/shop-faq";
import { StaggerReveal } from "@/components/motion/stagger-reveal";
import { SectionHeading } from "@/components/section-heading";
import { artworks } from "@/data/artworks";
import { shopIntro } from "@/data/copy";

export const metadata: Metadata = {
  title: "Shop",
  description: "Original acrylic paintings by Ayaz Ekici, available by inquiry. Commission a piece for a specific wall.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-5 pt-16 md:px-8 md:pt-24">
        <SectionHeading as="h1" id="shop-title" eyebrow="Shop" title="Original paintings" description={shopIntro} />
      </div>

      <section aria-labelledby="shop-title" className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <StaggerReveal className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {artworks.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </StaggerReveal>
      </section>

      <CommissionSteps />
      <ShopFaq />
    </>
  );
}
