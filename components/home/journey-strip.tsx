import { StaggerReveal } from "@/components/motion/stagger-reveal";
import { SectionHeading } from "@/components/section-heading";
import { journey } from "@/data/copy";

export function JourneyStrip() {
  return (
    <section aria-labelledby="journey-title" className="border-y border-line py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading id="journey-title" eyebrow="Journey" title="From Malatya to Abu Dhabi" />

        <StaggerReveal>
          <ol className="mt-14 grid gap-8 md:grid-cols-5">
            {journey.map((step) => (
              <li key={step.label} data-reveal className="border-t border-gold pt-6">
                <p className="font-display text-4xl text-ink">{step.year}</p>
                <p className="mt-3 text-muted">{step.label}</p>
              </li>
            ))}
          </ol>
        </StaggerReveal>
      </div>
    </section>
  );
}
