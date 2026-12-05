import type { Metadata } from "next";
import { CommissionSteps } from "@/components/shop/commission-steps";
import { ArtworkCard } from "@/components/shop/artwork-card";
import { ShopFaq } from "@/components/shop/shop-faq";
import { artworks } from "@/data/artworks";
import { shopIntro } from "@/data/copy";

export const metadata: Metadata = {
  title: "Shop",
  description: shopIntro,
};

export default function ShopPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pt-14 pb-16 md:px-8 md:pt-20">
        <div className="flex max-w-3xl flex-col gap-6">
          <p className="font-label text-sm font-medium tracking-[0.18em] text-muted-foreground uppercase">Shop</p>
          <h1 className="font-display text-6xl leading-[0.95] font-semibold text-balance md:text-8xl">
            Originals, <span className="text-primary">by inquiry.</span>
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground">{shopIntro}</p>
        </div>
      </section>

      <section aria-label="Available works" className="mx-auto grid max-w-7xl gap-x-8 gap-y-16 px-5 pb-24 sm:grid-cols-2 lg:grid-cols-3 md:px-8">
        {artworks.map((artwork) => (
          <ArtworkCard key={artwork.id} artwork={artwork} />
        ))}
      </section>

      <CommissionSteps />
      <ShopFaq />
    </>
  );
}
