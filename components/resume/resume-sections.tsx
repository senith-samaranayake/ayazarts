import type { TimelineEntry } from "@/data/timeline";
import { artist } from "@/data/artist";

export function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line pt-6 print:break-inside-avoid md:grid-cols-[12rem_1fr] md:gap-10">
      <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-muted">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export function ResumeEntries({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ul className="space-y-6">
      {entries.map((entry) => (
        <li key={entry.id}>
          <p className="text-sm text-muted">{entry.period}</p>
          <h3 className="font-display text-xl text-ink">{entry.title}</h3>
          <p className="text-muted">{entry.place}</p>
          {entry.note && <p className="mt-1 text-sm text-muted">{entry.note}</p>}
        </li>
      ))}
    </ul>
  );
}

export function ResumeSkills() {
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {artist.skills.map((skill) => (
        <li key={skill.name} className="flex justify-between gap-4 text-ink">
          <span>{skill.name}</span>
          <span className="text-muted">{skill.note ?? `${skill.level}%`}</span>
        </li>
      ))}
    </ul>
  );
}
