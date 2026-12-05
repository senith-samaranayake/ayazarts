import { SkillMeters } from "@/components/motion/skill-meters";
import { SectionHeading } from "@/components/section-heading";
import { artist } from "@/data/artist";
import { cn } from "@/lib/format";

const CHIP_COLORS = ["bg-coral text-on-coral", "bg-blush", "bg-muted-blue text-primary", "bg-beige"];

export function SkillsSection() {
  return (
    <section aria-labelledby="skills-title" className="bg-surface py-24">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:grid-cols-12 md:px-8">
        <div className="flex flex-col gap-10 md:col-span-5">
          <SectionHeading index="03" eyebrow="Mediums" title="Skills and tools" id="skills-title" />
          <ul className="flex flex-wrap gap-3">
            {artist.mediums.map((medium, index) => (
              <li
                key={medium}
                className={cn(
                  "rounded-full px-5 py-3 font-display text-xl font-medium",
                  CHIP_COLORS[index % CHIP_COLORS.length],
                )}
              >
                {medium}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-7">
          <SkillMeters skills={artist.skills} />
        </div>
      </div>
    </section>
  );
}
