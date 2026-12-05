import { Cloud, Flower } from "@/components/illustrations/doodles";
import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <section className="relative mx-auto flex max-w-3xl flex-col items-center gap-8 overflow-hidden px-5 py-32 text-center md:px-8">
      <Cloud className="pointer-events-none absolute -top-4 -left-6 w-40 text-muted-blue" />
      <Flower className="pointer-events-none absolute right-4 bottom-8 size-24 text-coral" />
      <p className="font-display text-8xl font-semibold text-primary md:text-9xl">404</p>
      <h1 className="font-display text-4xl font-semibold text-balance md:text-5xl">This page wandered off the canvas.</h1>
      <p className="text-lg text-muted-foreground">The link may be out of date, or the page may have moved.</p>
      <ButtonLink href="/">Back to the home page</ButtonLink>
    </section>
  );
}
