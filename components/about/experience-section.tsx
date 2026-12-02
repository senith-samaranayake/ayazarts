import { SectionHeading } from "@/components/section-heading";
import { Timeline } from "@/components/motion/timeline";
import { visibleTimeline } from "@/data/timeline";

export function ExperienceSection() {
  return (
    <section aria-labelledby="experience-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionHeading id="experience-title" eyebrow="Background" title="Education and experience" />
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <Timeline entries={visibleTimeline()} />
        </div>
      </div>
    </section>
  );
}
