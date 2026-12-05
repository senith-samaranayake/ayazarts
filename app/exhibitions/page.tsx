import type { Metadata } from "next";
import { ExhibitionsList } from "@/components/exhibitions/exhibitions-list";

export const metadata: Metadata = {
  title: "Exhibitions",
  description: "Exhibitions, workshops and press coverage by Ayaz Ekici.",
};

export default function ExhibitionsPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-14 pb-24 md:px-8 md:pt-20">
      <header className="mb-14 flex max-w-3xl flex-col gap-6">
        <p className="font-label text-sm font-medium tracking-[0.18em] text-muted-foreground uppercase">Exhibitions and press</p>
        <h1 className="font-display text-6xl leading-[0.95] font-semibold text-balance md:text-8xl">
          Shows and <span className="text-coral">press</span>
        </h1>
      </header>

      <ExhibitionsList />
    </section>
  );
}
