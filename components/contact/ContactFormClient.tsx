"use client";

import { useState, type FormEvent } from "react";
import { contactSchema } from "@/lib/validation";

type FieldErrors = Partial<Record<string, string>>;

export function ContactFormClient() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Order Inquiry");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});
    setSubmitted(false);

    const result = contactSchema.safeParse({
      fullName,
      email,
      phone,
      subject,
      message,
    });

    if (!result.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setSubmitted(true);
    setFullName("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="lg:col-span-7 bg-surface-container-low border border-outline-variant rounded-sm p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface uppercase">
            Full name
          </span>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            className="w-full min-h-[44px] bg-surface border border-outline-variant focus:border-on-surface focus:outline-none text-on-surface placeholder:text-on-surface-variant px-gutter-md py-gutter-sm rounded-sm font-body text-body-md"
          />
          {errors.fullName && (
            <span className="font-body text-body-sm text-error">
              {errors.fullName}
            </span>
          )}
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface uppercase">
            Email
          </span>
          <input
            type="email"
            required
            inputMode="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full min-h-[44px] bg-surface border border-outline-variant focus:border-on-surface focus:outline-none text-on-surface placeholder:text-on-surface-variant px-gutter-md py-gutter-sm rounded-sm font-body text-body-md"
          />
          {errors.email && (
            <span className="font-body text-body-sm text-error">
              {errors.email}
            </span>
          )}
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface uppercase">
            Phone number
          </span>
          <input
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+216 XX XXX XXX"
            aria-invalid={Boolean(errors.phone)}
            className="w-full min-h-[44px] bg-surface border border-outline-variant focus:border-on-surface focus:outline-none text-on-surface placeholder:text-on-surface-variant px-gutter-md py-gutter-sm rounded-sm font-mono text-mono-md"
          />
          {errors.phone && (
            <span className="font-body text-body-sm text-error">
              {errors.phone}
            </span>
          )}
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface uppercase">
            Subject
          </span>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full min-h-[44px] bg-surface border border-outline-variant focus:border-on-surface focus:outline-none text-on-surface px-gutter-md py-gutter-sm rounded-sm font-body text-body-md"
          >
            <option>Order Inquiry</option>
            <option>Product Question (MAGLOCK)</option>
            <option>Delivery &amp; Returns</option>
            <option>Gym / Partnership</option>
          </select>
        </label>
      </div>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-on-surface uppercase">
          Message
        </span>
        <textarea
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help?"
          aria-invalid={Boolean(errors.message)}
          className="w-full bg-surface border border-outline-variant focus:border-on-surface focus:outline-none text-on-surface placeholder:text-on-surface-variant px-gutter-md py-gutter-sm rounded-sm font-body text-body-md"
        />
        {errors.message && (
          <span className="font-body text-body-sm text-error">
            {errors.message}
          </span>
        )}
      </label>

      <button
        type="submit"
        className="w-full sm:w-auto self-start inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-on-primary px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors"
      >
        <span className="font-headline text-label-lg">SEND MESSAGE</span>
      </button>

      {submitted && (
        <div
          role="status"
          className="bg-success text-on-success px-gutter-md py-gutter-sm rounded-sm font-body text-body-sm"
        >
          Message validated (frontend preview). Connect an email or API endpoint
          to deliver customer inquiries to support@kavro.tn.
        </div>
      )}
    </form>
  );
}

