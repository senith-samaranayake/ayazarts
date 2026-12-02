import type { Metadata } from "next";
import { ExhibitionsList } from "@/components/exhibitions/exhibitions-list";
import { SectionHeading } from "@/components/section-heading";
import { exhibitionsNewestFirst } from "@/data/exhibitions";

export const metadata: Metadata = {
  title: "Exhibitions & Press",
  description: "Exhibitions, workshops and press coverage of Ayaz Ekici, from school shows in Şanlıurfa to virtual galleries.",
  alternates: { canonical: "/exhibitions" },
};

export default function ExhibitionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-16 md:px-8 md:pt-24">
      <SectionHeading
        as="h1"
        id="exhibitions-title"
        eyebrow="Record"
        title="Exhibitions & press"
        description="Exhibitions, workshops and press coverage, most recent first."
      />
      <section aria-labelledby="exhibitions-title" className="mt-14">
        <ExhibitionsList exhibitions={exhibitionsNewestFirst()} />
      </section>
    </div>
  );
}
