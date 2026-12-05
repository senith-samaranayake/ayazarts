"use client";

import { useActionState, useId } from "react";
import { sendInquiry } from "@/app/contact/actions";
import { initialContactState } from "@/lib/contact";

type FieldProps = {
  id: string;
  label: string;
  name: "name" | "email" | "message";
  defaultValue?: string;
  errors?: string[];
  type?: "text" | "email";
  multiline?: boolean;
  autoComplete?: string;
};

function Field({ id, label, name, defaultValue, errors, type = "text", multiline = false, autoComplete }: FieldProps) {
  const errorId = `${id}-error`;
  const hasError = Boolean(errors?.length);
  const inputClasses =
    "w-full rounded-2xl border-2 bg-paper px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none";

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-label text-sm font-semibold">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={6}
          required
          minLength={10}
          maxLength={2000}
          defaultValue={defaultValue}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          className={`${inputClasses} ${hasError ? "border-danger" : "border-border"}`}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required
          autoComplete={autoComplete}
          defaultValue={defaultValue}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          className={`${inputClasses} ${hasError ? "border-danger" : "border-border"}`}
        />
      )}
      {hasError && (
        <p id={errorId} className="text-sm font-semibold text-danger">
          {errors?.[0]}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendInquiry, initialContactState);
  const ids = { name: useId(), email: useId(), message: useId() };

  return (
    <div className="flex flex-col gap-8 rounded-[2.5rem] bg-card p-6 shadow-[8px_8px_0_var(--blush)] md:p-10">
      <form action={formAction} className="flex flex-col gap-6">
        <Field
          id={ids.name}
          label="Your name"
          name="name"
          autoComplete="name"
          defaultValue={state.values.name}
          errors={state.fieldErrors?.name}
        />
        <Field
          id={ids.email}
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={state.values.email}
          errors={state.fieldErrors?.email}
        />
        <Field
          id={ids.message}
          label="Message"
          name="message"
          multiline
          defaultValue={state.values.message}
          errors={state.fieldErrors?.message}
        />

        <div className="hidden" aria-hidden="true">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {state.status === "error" && (
          <p role="alert" className="font-semibold text-danger">
            {state.message}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-12 w-fit items-center rounded-full bg-primary px-8 font-label text-sm font-semibold text-primary-foreground shadow-[5px_5px_0_var(--coral)] transition hover:-translate-y-0.5 disabled:opacity-60 motion-reduce:transition-none"
        >
          {pending ? "Preparing…" : "Send message"}
        </button>
      </form>

      <div role="status" aria-live="polite">
        {state.status === "success" && (
          <div className="flex flex-col gap-3 rounded-2xl bg-muted-blue p-6">
            <p className="font-display text-2xl font-medium text-primary">Thank you. Your message is ready.</p>
            {state.mailtoHref ? (
              <a
                href={state.mailtoHref}
                className="inline-flex min-h-11 w-fit items-center font-label text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                Open your email app to send it
              </a>
            ) : (
              <p className="text-base">Ayaz will get back to you soon.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
