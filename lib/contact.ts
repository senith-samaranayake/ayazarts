import { z } from "zod";
import { artist } from "@/data/artist";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  email: z.email("Please enter a valid email address.").max(254, "Email is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(2000, "Message is too long (2,000 characters at most)."),
});

export type ContactValues = z.infer<typeof contactSchema>;

export type ContactFieldErrors = Partial<Record<keyof ContactValues, string[]>>;

export type ContactState = {
  status: "idle" | "error" | "success";
  message: string;
  values: Partial<ContactValues>;
  fieldErrors?: ContactFieldErrors;
  mailtoHref?: string;
};

export const initialContactState: ContactState = {
  status: "idle",
  message: "",
  values: {},
};

export function buildContactMailto(values: ContactValues): string {
  const subject = `Website enquiry from ${values.name}`;
  const body = `${values.message}\n\n— ${values.name} (${values.email})`;
  return `mailto:${artist.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
