import { ArchSketch, GeometricMark } from "@/components/illustrations/doodles";
import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <section className="relative mx-auto flex max-w-7xl flex-col items-start gap-8 overflow-hidden px-5 py-24 md:px-8 md:py-36">
      <ArchSketch className="pointer-events-none absolute top-8 right-4 hidden w-56 text-primary/30 md:block" />
      <GeometricMark className="size-14 text-coral" />
      <p className="font-display text-[clamp(7rem,24vw,18rem)] leading-[0.8] font-extrabold text-primary">404</p>
      <h1 className="font-display text-4xl leading-none font-bold text-balance uppercase md:text-6xl">
        This page wandered off the canvas.
      </h1>
      <ButtonLink href="/" variant="primary">
        Back to home
      </ButtonLink>
    </section>
  );
}
