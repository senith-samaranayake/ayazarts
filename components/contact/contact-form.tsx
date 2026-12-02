"use client";

import { useActionState } from "react";
import { sendInquiry } from "@/app/contact/actions";
import { initialContactState } from "@/lib/contact";

const FIELD_CLASSES =
  "mt-2 w-full rounded-sm border border-line bg-surface px-4 py-3 text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none";

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(sendInquiry, initialContactState);
  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} noValidate className="grid gap-6">
      {/* Honeypot: real visitors never see or fill this field. */}
      <div hidden>
        <label>
          Leave this field empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label htmlFor="contact-name" className="text-sm font-medium text-ink">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          defaultValue={state.values.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={FIELD_CLASSES}
        />
        {errors.name && (
          <p id="contact-name-error" className="mt-2 text-sm text-danger">
            {errors.name[0]}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className="text-sm font-medium text-ink">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state.values.email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className={FIELD_CLASSES}
        />
        {errors.email && (
          <p id="contact-email-error" className="mt-2 text-sm text-danger">
            {errors.email[0]}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          defaultValue={state.values.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={FIELD_CLASSES}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-2 text-sm text-danger">
            {errors.message[0]}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex min-h-11 items-center justify-center rounded-sm bg-accent px-6 text-sm font-medium text-on-accent hover:bg-accent-2 disabled:opacity-60"
        >
          {isPending ? "Preparing your message…" : "Send message"}
        </button>
        <p className="text-sm text-muted">
          Your message opens in your own email app. Nothing is stored on this website.
        </p>
      </div>

      <div role="status" aria-live="polite">
        {state.status === "error" && <p className="text-sm text-danger">{state.message}</p>}
        {state.status === "success" && (
          <div className="space-y-3 rounded-sm border border-line p-4">
            <p className="text-ink">Thank you. Your email app should open with your message ready to send.</p>
            {state.mailtoHref && (
              <a href={state.mailtoHref} className="inline-flex min-h-11 items-center font-medium text-accent underline underline-offset-4">
                Open my email app
              </a>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
