"use server";

import { z } from "zod";
import { buildContactMailto, contactSchema, type ContactState } from "@/lib/contact";

function readField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function sendInquiry(_previousState: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: readField(formData, "name"),
    email: readField(formData, "email"),
    message: readField(formData, "message"),
  };

  // Bots fill the hidden honeypot field. They get a success response but no mail link.
  if (readField(formData, "website")) {
    return { status: "success", message: "", values: {} };
  }

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const flattened = z.flattenError(parsed.error).fieldErrors;
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      values,
      fieldErrors: {
        name: flattened.name,
        email: flattened.email,
        message: flattened.message,
      },
    };
  }

  return {
    status: "success",
    message: "",
    values: {},
    mailtoHref: buildContactMailto(parsed.data),
  };
}
