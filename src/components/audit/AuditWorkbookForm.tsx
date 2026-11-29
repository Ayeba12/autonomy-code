"use client";

import Link from "next/link";
import { useState } from "react";
import { AUDIT_CONTACT_EMAIL, auditWorkbook } from "@/content/audit-workbook";

type FormState = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "w-full rounded-xl border border-line bg-white px-4 py-3.5 text-body-m text-ink outline-none transition-colors duration-200 placeholder:text-mute hover:border-ink/30 focus-visible:border-brand-hot focus-visible:ring-2 focus-visible:ring-brand/30";

const contactLink = (
  <a
    href={`mailto:${AUDIT_CONTACT_EMAIL}`}
    className="font-medium text-ink underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
  >
    {AUDIT_CONTACT_EMAIL}
  </a>
);

/**
 * The Audit workbook form: first name, email and consent. Posts to
 * /api/audit-workbook, which emails the download link and adds the
 * reader to the mailing list.
 */
export const AuditWorkbookForm = () => {
  const [state, setState] = useState<FormState>("idle");
  const { form } = auditWorkbook;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setState("submitting");
    try {
      const response = await fetch("/api/audit-workbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: data.get("first-name"),
          email: data.get("email"),
          consent: data.get("consent") === "on",
          website: data.get("website"),
        }),
      });
      setState(response.ok ? "success" : "error");
    } catch {
      setState("error");
    }
  };

  if (state === "success") {
    return (
      <div className="flex flex-col gap-4" role="status">
        <h2 className="text-h4">{form.success.title}</h2>
        <p className="text-body-l text-ink">{form.success.body}</p>
        <p className="text-body-s text-slate">
          {form.success.note} {contactLink}.
        </p>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit} aria-labelledby="audit-form-title">
      <div>
        <h2 id="audit-form-title" className="text-h4">
          {form.title}
        </h2>
        <p className="mt-2 text-body-m text-slate">{form.lead}</p>
      </div>

      {/* Honeypot: hidden from people, tempting to scripts. */}
      <div className="hidden" aria-hidden>
        <label htmlFor="audit-website">Website</label>
        <input id="audit-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="audit-first-name" className="text-body-m font-medium">
          First name
        </label>
        <input
          id="audit-first-name"
          name="first-name"
          type="text"
          required
          maxLength={256}
          autoComplete="given-name"
          className={inputClasses}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="audit-email" className="text-body-m font-medium">
          Email address
        </label>
        <input
          id="audit-email"
          name="email"
          type="email"
          required
          maxLength={256}
          autoComplete="email"
          className={inputClasses}
        />
      </div>

      <label htmlFor="audit-consent" className="flex cursor-pointer items-start gap-3 text-body-s text-slate">
        <input
          id="audit-consent"
          name="consent"
          type="checkbox"
          required
          className="mt-0.5 size-5 shrink-0 cursor-pointer accent-brand-hot focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-hot"
        />
        <span>{form.consent}</span>
      </label>

      <button
        type="submit"
        disabled={state === "submitting"}
        className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-pill bg-brand px-6 py-3 text-body-m font-medium text-white transition-all duration-350 hover:rounded-2xl hover:bg-brand-hot focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-default disabled:opacity-60"
      >
        {state === "submitting" ? "Please wait..." : form.submit}
      </button>

      {state === "error" && (
        <p className="text-body-s text-brand-hot" role="alert">
          {form.error} {contactLink}.
        </p>
      )}

      <p className="text-body-xs text-slate">
        {form.format} ·{" "}
        <Link href="/privacy-policy" className="underline decoration-brand/40 underline-offset-4 hover:decoration-brand">
          Privacy policy
        </Link>
      </p>
    </form>
  );
};
