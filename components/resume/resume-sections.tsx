import type { ReactNode } from "react";
import { exhibitionDateLabel } from "@/components/exhibitions/exhibition-card";
import { ContactDetails } from "@/components/contact/contact-details";
import { artist } from "@/data/artist";
import { exhibitionsNewestFirst } from "@/data/exhibitions";
import { visibleTimeline } from "@/data/timeline";

function ResumeBlock({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-8 border-t border-border pt-10 md:grid-cols-12 md:gap-12">
      <h2 id={id} className="font-display text-3xl font-bold md:col-span-4">
        {title}
      </h2>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

export function ResumeSections() {
  const timeline = visibleTimeline();

  return (
    <div className="flex flex-col gap-16">
      <ResumeBlock id="resume-profile" title="Profile">
        <div className="flex flex-col gap-5 text-lg leading-relaxed">
          <p>{artist.summary}</p>
          <p className="text-muted-foreground">{artist.vision}</p>
        </div>
      </ResumeBlock>

      <ResumeBlock id="resume-timeline" title="Education and career">
        <ol className="flex flex-col gap-8">
          {timeline.map((entry) => (
            <li key={entry.id} className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-muted-foreground">{entry.period}</p>
              <p className="font-display text-xl font-bold">{entry.title}</p>
              <p className="text-base text-muted-foreground">{entry.place}</p>
              {entry.note && <p className="text-base">{entry.note}</p>}
            </li>
          ))}
        </ol>
      </ResumeBlock>

      <ResumeBlock id="resume-exhibitions" title="Exhibitions">
        <ul className="flex flex-col gap-6">
          {exhibitionsNewestFirst().map((exhibition) => (
            <li key={exhibition.id} className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-muted-foreground">{exhibitionDateLabel(exhibition.date)}</p>
              <p className="font-display text-xl font-bold">{exhibition.title}</p>
              <p className="text-base text-muted-foreground">{exhibition.venue}</p>
            </li>
          ))}
        </ul>
      </ResumeBlock>

      <ResumeBlock id="resume-skills" title="Skills and languages">
        <ul className="flex flex-col gap-3">
          {artist.skills.map((skill) => (
            <li key={skill.name} className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
              <span className="text-lg font-semibold">{skill.name}</span>
              <span className="text-sm text-muted-foreground">{skill.note ?? "Working knowledge"}</span>
            </li>
          ))}
        </ul>
      </ResumeBlock>

      <ResumeBlock id="resume-contact" title="Contact">
        <ContactDetails />
      </ResumeBlock>
    </div>
  );
}
