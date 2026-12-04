"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

const services = [
  "Glass stickering",
  "Signage",
  "Wallpaper",
  "A full floor",
] as const;

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const company = String(data.get("company") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const service = String(data.get("service") || "").trim();
    const message = String(data.get("message") || "").trim();

    const body = [
      `Name: ${name}`,
      `Company: ${company}`,
      `Email: ${email}`,
      `Phone: ${phone || "—"}`,
      `Needed: ${service}`,
      "",
      message,
    ].join("\n");

    const subject = `Project enquiry — ${company || name}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="border border-line bg-panel p-6 sm:p-8">
        <p className="font-display text-3xl tracking-tight">Enquiry ready.</p>
        <p className="mt-3 text-sm leading-6 text-muted">
          Your mail app should open with the details filled in, addressed to {site.email}.
          If it does not, send the same note there directly.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 text-sm underline underline-offset-4"
        >
          Write another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="border border-line bg-panel p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" autoComplete="name" />
        <Field label="Company" name="company" autoComplete="organization" />
        <Field label="Email" name="email" type="email" autoComplete="email" />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" required={false} />
      </div>

      <label className="mt-5 block text-xs uppercase tracking-[0.16em] text-muted">
        What you need
        <select
          name="service"
          required
          defaultValue=""
          className="mt-2 w-full border-b border-ink/20 bg-transparent py-3 text-base tracking-normal text-ink outline-none focus:border-teal"
        >
          <option value="" disabled>
            Select a service
          </option>
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-5 block text-xs uppercase tracking-[0.16em] text-muted">
        The space
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Address, floor, and what should change — glass, signs, walls, or all of it."
          className="mt-2 w-full resize-y border-b border-ink/20 bg-transparent py-3 text-base tracking-normal text-ink outline-none placeholder:text-ink/35 focus:border-teal"
        />
      </label>

      <button
        type="submit"
        className="mt-8 bg-ink px-5 py-3 text-sm text-paper hover:bg-teal-deep"
      >
        Send enquiry
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required = true,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-xs uppercase tracking-[0.16em] text-muted">
      {label}
      {!required ? <span className="tracking-normal text-ink/40"> · optional</span> : null}
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="mt-2 w-full border-b border-ink/20 bg-transparent py-3 text-base tracking-normal text-ink outline-none focus:border-teal"
      />
    </label>
  );
}
