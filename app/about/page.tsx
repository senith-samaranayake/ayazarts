import type { Metadata } from "next";
import { AboutIntro } from "@/components/about/about-intro";
import { ExperienceSection } from "@/components/about/experience-section";
import { SkillsSection } from "@/components/about/skills-section";
import { StatementSection } from "@/components/about/statement-section";
import { TeachingAndTherapy } from "@/components/about/teaching-therapy";
import { artist } from "@/data/artist";

export const metadata: Metadata = {
  title: "About",
  description: `Biography, artist statement and education of ${artist.name}, a painter, sculptor and visual arts teacher based in Abu Dhabi.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <StatementSection />
      <TeachingAndTherapy />
      <ExperienceSection />
      <SkillsSection />
    </>
  );
}
