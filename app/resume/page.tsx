import type { Metadata } from "next";
import { PrintButton } from "@/components/resume/print-button";
import { ResumeEntries, ResumeSection, ResumeSkills } from "@/components/resume/resume-sections";
import { artist } from "@/data/artist";
import { visibleTimeline } from "@/data/timeline";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${artist.name}: education, experience and skills in visual arts.`,
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  const entries = visibleTimeline();
  const education = entries.filter((entry) => entry.kind === "education");
  const experience = entries.filter((entry) => entry.kind === "career");

  return (
    <article className="mx-auto max-w-4xl px-5 pb-24 pt-16 md:px-8 md:pt-24 print:max-w-none print:px-0 print:pb-0 print:pt-0">
      <header className="flex flex-wrap items-start justify-between gap-6 print:block">
        <div>
          <h1 className="font-display text-5xl leading-tight md:text-6xl">{artist.name}</h1>
          <p className="mt-3 text-lg text-muted">{artist.tagline}</p>
          <p className="mt-2 text-sm text-muted">
            {artist.basedIn} · {artist.email} · {artist.phone}
          </p>
        </div>
        <div className="print:hidden">
          <PrintButton />
        </div>
      </header>

      <div className="mt-12 flex flex-col gap-10">
        <ResumeSection title="Summary">
          <p className="leading-relaxed text-ink">{artist.summary}</p>
        </ResumeSection>

        <ResumeSection title="Experience">
          <ResumeEntries entries={experience} />
        </ResumeSection>

        <ResumeSection title="Education">
          <ResumeEntries entries={education} />
        </ResumeSection>

        <ResumeSection title="Skills">
          <ResumeSkills />
        </ResumeSection>
      </div>
    </article>
  );
}
