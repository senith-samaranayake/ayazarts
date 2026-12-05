import { exhibitionsNewestFirst } from "@/data/exhibitions";
import { artist } from "@/data/artist";
import { visibleTimeline } from "@/data/timeline";
import { ContactDetails } from "@/components/contact/contact-details";

function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`resume-${title.toLowerCase().replace(/\s+/g, "-")}`} className="grid gap-6 border-t-2 border-border py-10 md:grid-cols-12 md:gap-12">
      <h2
        id={`resume-${title.toLowerCase().replace(/\s+/g, "-")}`}
        className="font-display text-3xl font-semibold md:col-span-4"
      >
        {title}
      </h2>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

export function ResumeSections() {
  const timeline = visibleTimeline();
  const exhibitions = exhibitionsNewestFirst();

  return (
    <div className="flex flex-col">
      <ResumeSection title="Profile">
        <p className="text-lg leading-relaxed">{artist.summary}</p>
        <p className="mt-4 text-base text-muted-foreground">{artist.vision}</p>
      </ResumeSection>

      <ResumeSection title="Education and experience">
        <ol className="flex flex-col gap-6">
          {timeline.map((entry) => (
            <li key={entry.id} className="flex flex-col gap-1">
              <p className="font-label text-sm font-semibold text-muted-foreground">{entry.period}</p>
              <p className="font-display text-xl font-medium">{entry.title}</p>
              <p className="text-base text-muted-foreground">{entry.place}</p>
            </li>
          ))}
        </ol>
      </ResumeSection>

      <ResumeSection title="Exhibitions">
        <ul className="flex flex-col gap-4">
          {exhibitions.map((exhibition) => (
            <li key={exhibition.id} className="flex flex-col gap-1">
              <p className="font-display text-xl font-medium">{exhibition.title}</p>
              <p className="text-base text-muted-foreground">
                {exhibition.date.includes("[confirm]") ? "Date to be confirmed" : exhibition.date} · {exhibition.venue}
              </p>
            </li>
          ))}
        </ul>
      </ResumeSection>

      <ResumeSection title="Skills and languages">
        <ul className="grid gap-2 sm:grid-cols-2">
          {artist.skills.map((skill) => (
            <li key={skill.name} className="text-base">
              {skill.name}
              {skill.note && <span className="text-muted-foreground"> · {skill.note}</span>}
            </li>
          ))}
        </ul>
      </ResumeSection>

      <ResumeSection title="Contact">
        <ContactDetails />
      </ResumeSection>
    </div>
  );
}
