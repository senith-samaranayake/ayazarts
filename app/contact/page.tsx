import type { Metadata } from "next";
import { ContactDetails } from "@/components/contact/contact-details";
import { ContactForm } from "@/components/contact/contact-form";
import { contactIntro } from "@/data/copy";

export const metadata: Metadata = {
  title: "Contact",
  description: contactIntro,
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-14 pb-24 md:px-8 md:pt-20">
      <div className="grid gap-16 md:grid-cols-12">
        <header className="flex flex-col gap-6 md:col-span-5">
          <p className="font-label text-sm font-medium tracking-[0.18em] text-muted-foreground uppercase">Contact</p>
          <h1 className="font-display text-6xl leading-[0.95] font-semibold text-balance md:text-7xl">
            Let&apos;s <span className="text-primary">talk.</span>
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground">{contactIntro}</p>
          <ContactDetails />
        </header>

        <div className="md:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
