import type { Metadata } from "next";
import { CommissionSteps } from "@/components/shop/commission-steps";
import { ArtworkCard } from "@/components/shop/artwork-card";
import { ShopFaq } from "@/components/shop/shop-faq";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { artworks } from "@/data/artworks";
import { commissionBand, shopIntro } from "@/data/copy";

export const metadata: Metadata = {
  title: "Shop",
  description: "Original acrylic paintings by Ayaz Ekici, available by inquiry, with commissions on request.",
};

export default function ShopPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pt-12 pb-16 md:px-8 md:pt-16">
        <div className="flex flex-col gap-6">
          <SectionHeading
            level="h1"
            eyebrow="Shop"
            title={
              <>
                Originals, <span className="bg-accent px-2">by inquiry.</span>
              </>
            }
          />
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{shopIntro}</p>
        </div>
      </section>

      <section aria-label="Available works" className="mx-auto grid max-w-7xl gap-x-8 gap-y-14 px-5 pb-24 sm:grid-cols-2 md:px-8 lg:grid-cols-3">
        {artworks.map((artwork) => (
          <ArtworkCard key={artwork.id} artwork={artwork} />
        ))}
      </section>

      <section aria-labelledby="commission-band-title" className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="flex flex-col gap-8 rounded-[2.5rem] bg-accent p-10 text-accent-foreground md:flex-row md:items-center md:justify-between md:p-16">
          <div className="flex flex-col gap-4">
            <h2 id="commission-band-title" className="font-display text-4xl font-bold">
              {commissionBand.title}
            </h2>
            <p className="max-w-xl text-lg">{commissionBand.body}</p>
          </div>
          <ButtonLink href="/contact">Start a commission</ButtonLink>
        </div>
      </section>

      <CommissionSteps />
      <ShopFaq />
    </>
  );
}
