import type { Metadata } from "next";
import { ExhibitionsList } from "@/components/exhibitions/exhibitions-list";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Exhibitions",
  description: "Group shows, school exhibitions and virtual galleries by Ayaz Ekici in Türkiye and the UAE.",
};

export default function ExhibitionsPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-12 pb-24 md:px-8 md:pt-16">
      <div className="mb-16 flex flex-col gap-6">
        <SectionHeading
          level="h1"
          eyebrow="Exhibitions"
          title={
            <>
              Shows and <span className="bg-accent px-2">press.</span>
            </>
          }
        />
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Group shows, school exhibitions and virtual galleries across Türkiye and the UAE.
        </p>
      </div>
      <ExhibitionsList />
    </section>
  );
}
