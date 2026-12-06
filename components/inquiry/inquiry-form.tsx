"use client";

import { useId, useState, type FormEvent } from "react";
import { artist } from "@/data/artist";
import { cn } from "@/lib/format";

type InquiryKind = "artwork" | "commission" | "contact";
type FieldName = "name" | "email" | "message" | "artworkSlug";
type FieldErrors = Partial<Record<FieldName, string>>;
type SubmitStatus = "idle" | "sending" | "success" | "error";

type ApiIssue = { field: string; message: string };
type ApiErrorBody = { error?: string; issues?: ApiIssue[] };

type InquiryFormProps = {
  kind: InquiryKind;
  artworkSlug?: string;
  submitLabel?: string;
};

function toFieldErrors(issues: ApiIssue[] | undefined): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of issues ?? []) {
    if (issue.field === "name" || issue.field === "email" || issue.field === "message" || issue.field === "artworkSlug") {
      errors[issue.field] ??= issue.message;
    }
  }
  return errors;
}

type InquiryFieldProps = {
  id: string;
  name: "name" | "email" | "message";
  label: string;
  error?: string;
  type?: "text" | "email";
  multiline?: boolean;
  autoComplete?: string;
};

function InquiryField({ id, name, label, error, type = "text", multiline = false, autoComplete }: InquiryFieldProps) {
  const errorId = `${id}-error`;
  const sharedProps = {
    id,
    name,
    required: true,
    autoComplete,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
    className: cn(
      "w-full rounded-2xl border-2 bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground",
      error ? "border-danger" : "border-border",
    ),
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {multiline ? (
        <textarea rows={6} minLength={10} maxLength={2000} {...sharedProps} />
      ) : (
        <input type={type} {...sharedProps} />
      )}
      {error && (
        <p id={errorId} className="text-sm font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function InquiryForm({ kind, artworkSlug, submitLabel = "Send message" }: InquiryFormProps) {
  const ids = { name: useId(), email: useId(), message: useId() };
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverMessage, setServerMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("sending");
    setFieldErrors({});
    setServerMessage("");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          artworkSlug,
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });

      if (response.ok) {
        form.reset();
        setStatus("success");
        return;
      }

      const body = (await response.json().catch(() => ({}))) as ApiErrorBody;
      setFieldErrors(toFieldErrors(body.issues));
      setServerMessage(body.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setServerMessage("We could not reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  const isSending = status === "sending";

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <InquiryField
          id={ids.name}
          name="name"
          label="Your name"
          autoComplete="name"
          error={fieldErrors.name}
        />
        <InquiryField
          id={ids.email}
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          error={fieldErrors.email}
        />
        <InquiryField
          id={ids.message}
          name="message"
          label="Message"
          multiline
          error={fieldErrors.message}
        />

        <div className="hidden" aria-hidden="true">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {status === "error" && (
          <p role="alert" className="font-semibold text-danger">
            {serverMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={isSending}
          className="inline-flex min-h-12 w-fit items-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-60 motion-reduce:transition-none"
        >
          {isSending ? "Sending…" : submitLabel}
        </button>
      </form>

      <div role="status" aria-live="polite">
        {status === "success" && (
          <div className="flex flex-col gap-3 rounded-3xl bg-accent p-6 text-accent-foreground">
            <p className="font-display text-2xl font-bold">Thank you. Your message has been received.</p>
            <p className="text-base">Ayaz will reply by email. For a faster answer, message him on WhatsApp.</p>
            <a
              href={artist.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-fit items-center font-semibold underline underline-offset-4"
            >
              Open WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
