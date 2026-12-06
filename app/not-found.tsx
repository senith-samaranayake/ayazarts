import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-start gap-8 px-5 py-24 md:px-8">
      <p className="text-sm font-semibold opacity-80">Error 404</p>
      <h1 className="font-display text-6xl leading-[0.95] font-extrabold text-balance md:text-8xl">
        This page has left the frame.
      </h1>
      <p className="text-lg text-muted-foreground">The page you are looking for does not exist or has moved.</p>
      <ButtonLink href="/">Back to home</ButtonLink>
    </section>
  );
}
