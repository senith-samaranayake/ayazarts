import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start gap-6 px-5 py-32 md:px-8">
      <p className="text-sm uppercase tracking-[0.2em] text-muted">404</p>
      <h1 className="font-display text-5xl leading-tight md:text-7xl">This page is not on the wall.</h1>
      <p className="text-lg text-muted">The address may have changed, or the work may have moved.</p>
      <ButtonLink href="/">Back to home</ButtonLink>
    </div>
  );
}
