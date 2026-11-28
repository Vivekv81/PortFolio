"use client";

import * as React from "react";
import { Check, Copy, Loader2, Send } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const fieldClass =
  "w-full rounded-xl border border-border bg-surface-2/70 px-3.5 py-2.5 text-[0.9rem] text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-accent/50 focus:bg-surface-2 focus:outline-none focus:ring-2 focus:ring-accent/15";

export function ContactForm() {
  const [values, setValues] = React.useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = React.useState<Errors>({});
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent">("idle");
  const [mailto, setMailto] = React.useState("");
  const [copied, setCopied] = React.useState(false);

  const update =
    (field: keyof typeof values) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    };

  const validate = () => {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      next.email = "Please add a valid email address.";
    }
    if (values.message.trim().length < 10) {
      next.message = "Please add a little more detail (10+ characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setStatus("sending");

    const subject = `Portfolio enquiry from ${values.name.trim()}`;
    const body = [
      `Hi Vivek,`,
      "",
      values.message.trim(),
      "",
      "—",
      `From: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
    ].join("\n");

    const href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setMailto(href);

    window.setTimeout(() => {
      setStatus("sent");
      window.location.href = href;
    }, 350);
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const copyText = [
    `To: ${site.email}`,
    `Subject: Portfolio enquiry from ${values.name.trim()}`,
    "",
    values.message.trim(),
    "",
    `From: ${values.name.trim()} (${values.email.trim()})`,
  ].join("\n");

  if (status === "sent") {
    return (
      <div className="flex h-full flex-col items-start justify-center rounded-2xl border border-border bg-surface p-7 shadow-soft sm:p-8">
        <span className="grid size-11 place-items-center rounded-full border border-accent/30 bg-accent/10 text-accent">
          <Check className="size-5" />
        </span>
        <h3 className="mt-5 font-serif text-2xl tracking-tight">
          Your message is ready.
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Your email app should have opened with the message prefilled. If it
          didn&apos;t, use one of the options below.
        </p>

        <div className="mt-6 flex w-full flex-col gap-2.5">
          <a
            href={mailto}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            <Send className="size-4" /> Open in email app
          </a>
          <button
            type="button"
            onClick={() => copy(copyText)}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-surface-2 text-sm font-medium transition-colors hover:border-foreground/25"
          >
            {copied ? (
              <>
                <Check className="size-4 text-accent" /> Copied to clipboard
              </>
            ) : (
              <>
                <Copy className="size-4" /> Copy message
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setValues({ name: "", email: "", message: "" });
            }}
            className="mt-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Write another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-7"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-[0.95rem] font-medium tracking-tight">
          Send a message
        </h3>
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted-foreground">
          Opens your mail app
        </span>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted-foreground"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={update("name")}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={cn(fieldClass, errors.name && "border-destructive/60")}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs text-destructive">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted-foreground"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update("email")}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={cn(fieldClass, errors.email && "border-destructive/60")}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs text-destructive">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted-foreground"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            value={values.message}
            onChange={update("message")}
            placeholder="Tell me about the role, project or idea…"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={cn(
              fieldClass,
              "resize-none",
              errors.message && "border-destructive/60",
            )}
          />
          {errors.message && (
            <p
              id="contact-message-error"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-foreground text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-70"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Preparing…
          </>
        ) : (
          <>
            Send message
            <Send className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </>
        )}
      </button>

      <p className="mt-3 text-center text-[0.7rem] leading-relaxed text-muted-foreground">
        This form composes an email in your own mail app. Nothing is stored on
        this site.
      </p>
    </form>
  );
}
