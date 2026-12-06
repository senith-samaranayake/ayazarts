import type { Metadata } from "next";
import { PrintButton } from "@/components/resume/print-button";
import { ResumeSections } from "@/components/resume/resume-sections";
import { artist } from "@/data/artist";

export const metadata: Metadata = {
  title: "Resume",
  description: `Education, career, exhibitions, skills and contact details for ${artist.name}.`,
};

export default function ResumePage() {
  return (
    <section className="mx-auto max-w-5xl px-5 pt-12 pb-24 md:px-8 md:pt-16">
      <header className="flex flex-col gap-8 border-b border-border pb-12 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-semibold opacity-80">Resume</p>
          <h1 className="font-display text-5xl leading-none font-extrabold md:text-7xl">{artist.name}</h1>
          <p className="text-lg text-muted-foreground">
            {artist.subline} · {artist.basedIn}
          </p>
        </div>
        <PrintButton />
      </header>
      <div className="pt-16">
        <ResumeSections />
      </div>
    </section>
  );
}
