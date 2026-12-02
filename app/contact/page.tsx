import type { Metadata } from "next";
import { ContactDetails } from "@/components/contact/contact-details";
import { ContactForm } from "@/components/contact/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { contactIntro } from "@/data/copy";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Ayaz Ekici about a painting, a commission or an art workshop.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-16 md:px-8 md:pt-24">
      <SectionHeading as="h1" id="contact-title" eyebrow="Contact" title="Let’s talk" description={contactIntro} />

      <div className="mt-16 grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <ContactDetails />
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
