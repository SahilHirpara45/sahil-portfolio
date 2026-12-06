"use client";

import { useEffect, useRef, useState } from "react";
import { contactSchema, fieldErrors, reasonLabels } from "@/lib/validations";
import { cn } from "@/lib/utils";
import { buttonClass } from "@/components/ui/button";
import { CheckIcon, MailIcon } from "@/components/ui/icons";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string; mailto?: boolean };

const inputClass =
  "w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-[15px] text-fg placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none aria-[invalid=true]:border-warning";

export function ContactForm({ email }: { email: string }) {
  const startedAt = useRef<number | null>(null);
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries());
    const values = { ...raw, startedAt: startedAt.current ?? Date.now() - 5000 };
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      const first = Object.keys(errs)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const body = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        fields?: Record<string, string>;
        fallback?: string;
      };
      if (res.ok && body.ok) {
        setStatus({ kind: "sent" });
        form.reset();
        return;
      }
      if (body.fields) setErrors(body.fields);
      setStatus({
        kind: "error",
        message: body.error ?? "Something went wrong. Please email me directly.",
        mailto: body.fallback === "mailto" || res.status >= 500 || res.status === 429,
      });
    } catch {
      setStatus({ kind: "error", message: "Network error. Please email me directly.", mailto: true });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="card flex flex-col items-start gap-3 p-8" role="status" aria-live="polite" data-testid="contact-success">
        <span className="inline-flex size-10 items-center justify-center rounded-full bg-accent-soft text-accent">
          <CheckIcon size={20} />
        </span>
        <h2 className="h3">Thanks, your message is on its way.</h2>
        <p className="text-muted">I read every message and reply from {email}.</p>
        <button type="button" className={buttonClass("secondary", "sm")} onClick={() => setStatus({ kind: "idle" })}>
          Send another
        </button>
      </div>
    );
  }

  const field = (name: string) => ({
    id: `contact-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  const errorText = (name: string) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-warning">
        {errors[name]}
      </p>
    ) : null;

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent("Hello from your portfolio")}`;

  return (
    <form noValidate onSubmit={onSubmit} className="card grid gap-5 p-6 md:p-8" data-testid="contact-form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
            Your name
          </label>
          <input {...field("name")} type="text" autoComplete="name" className={inputClass} placeholder="Priya Sharma" />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">
            Email
          </label>
          <input {...field("email")} type="email" autoComplete="email" className={inputClass} placeholder="priya@company.com" />
          {errorText("email")}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-organization" className="mb-1.5 block text-sm font-medium">
            Company <span className="font-normal text-muted">(optional)</span>
          </label>
          <input {...field("organization")} type="text" autoComplete="organization" className={inputClass} />
          {errorText("organization")}
        </div>
        <div>
          <label htmlFor="contact-reason" className="mb-1.5 block text-sm font-medium">
            This is about
          </label>
          <select {...field("reason")} defaultValue="hiring" className={inputClass}>
            {Object.entries(reasonLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea
          {...field("message")}
          rows={6}
          className={cn(inputClass, "resize-y")}
          placeholder="The role, the team and what you would like to talk about."
        />
        {errorText("message")}
      </div>
      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className={buttonClass("primary", "md")} disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : "Send message"}
        </button>
        <p className="text-sm text-muted">
          Prefer email?{" "}
          <a href={mailtoHref} className="link">
            {email}
          </a>
        </p>
      </div>
      <div aria-live="polite" className="min-h-0">
        {status.kind === "error" ? (
          <div className="rounded-lg border border-warning/40 px-4 py-3 text-sm" data-testid="contact-error">
            <p className="text-fg">{status.message}</p>
            {status.mailto ? (
              <a href={mailtoHref} className={cn(buttonClass("secondary", "sm"), "mt-3")}>
                <MailIcon size={14} /> Email {email}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </form>
  );
}
