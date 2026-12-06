import type { Metadata } from "next";
import { ContactDetails } from "@/components/contact/contact-details";
import { InquiryForm } from "@/components/inquiry/inquiry-form";
import { SectionHeading } from "@/components/section-heading";
import { contactIntro, workshopBand } from "@/data/copy";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send a message to Ayaz Ekici about a painting, a commission or a workshop.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-12 pb-24 md:px-8 md:pt-16">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="flex flex-col gap-10 lg:col-span-5">
          <SectionHeading
            level="h1"
            eyebrow="Contact"
            title={
              <>
                Let&apos;s <span className="bg-accent px-2">talk.</span>
              </>
            }
          />
          <p className="text-lg leading-relaxed text-muted-foreground">{contactIntro}</p>
          <ContactDetails />
          <section aria-labelledby="workshop-title" className="flex flex-col gap-3 rounded-[2rem] bg-surface p-8">
            <h2 id="workshop-title" className="font-display text-2xl font-bold">
              {workshopBand.title}
            </h2>
            <p className="text-base leading-relaxed">{workshopBand.body}</p>
          </section>
        </div>

        <div className="rounded-[2.5rem] bg-card p-6 md:p-10 lg:col-span-6 lg:col-start-7">
          <InquiryForm kind="contact" submitLabel="Send message" />
        </div>
      </div>
    </section>
  );
}
