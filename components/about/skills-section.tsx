import { SkillMeters } from "@/components/motion/skill-meters";
import { SectionHeading } from "@/components/section-heading";
import { artist } from "@/data/artist";

export function SkillsSection() {
  return (
    <section aria-labelledby="skills-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionHeading id="skills-title" eyebrow="Languages and tools" title="Skills" />
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <SkillMeters skills={artist.skills} />
        </div>
      </div>
    </section>
  );
}
