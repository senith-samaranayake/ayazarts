import type { Metadata } from "next";
import { PrintButton } from "@/components/resume/print-button";
import { ResumeSections } from "@/components/resume/resume-sections";
import { artist } from "@/data/artist";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${artist.name}, painter, sculptor and visual arts teacher.`,
};

export default function ResumePage() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-14 pb-24 md:px-8 md:pt-20">
      <header className="mb-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-5">
          <p className="font-label text-sm font-medium tracking-[0.18em] text-muted-foreground uppercase">Resume</p>
          <h1 className="font-display text-6xl leading-[0.95] font-semibold md:text-8xl">{artist.name}</h1>
          <p className="font-display text-2xl text-primary">{artist.subline}</p>
        </div>
        <PrintButton />
      </header>

      <ResumeSections />
    </section>
  );
}
