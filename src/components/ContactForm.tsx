"use client";

import { FormEvent, useState } from "react";
import { services } from "@/lib/content";
import { site } from "@/lib/site";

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
      `Service: ${service}`,
      "",
      message,
    ].join("\n");

    const subject = `Quote request — ${company || name}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="border border-line bg-panel p-6 sm:p-8">
        <p className="font-display text-[1.5rem] leading-[1.2] font-normal tracking-[-0.025em]">
          Quote request ready.
        </p>
        <p className="mt-3 text-sm leading-6 text-muted">
          Your mail app should open with this enquiry, addressed to {site.email}. If it does not,
          send the same note there or message us on WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 text-sm underline underline-offset-4"
        >
          Write another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="border border-line bg-panel p-6 shadow-[0_16px_40px_rgba(23,23,22,0.06)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" autoComplete="name" />
        <Field label="Company" name="company" autoComplete="organization" />
        <Field label="Email" name="email" type="email" autoComplete="email" />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" required={false} />
      </div>

      <label className="mt-5 block text-xs font-medium tracking-wide text-muted">
        Service
        <select
          name="service"
          required
          defaultValue=""
          className="mt-2 w-full border border-line bg-paper px-3 py-3 text-sm text-ink outline-none focus:border-ink"
        >
          <option value="" disabled>
            Select a service
          </option>
          {services.map((service) => (
            <option key={service.title} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-5 block text-xs font-medium tracking-wide text-muted">
        Project details
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Site address, approximate area, and what you need done."
          className="mt-2 w-full resize-y border border-line bg-paper px-3 py-3 text-sm text-ink outline-none placeholder:text-ink/35 focus:border-ink"
        />
      </label>

      <button
        type="submit"
        className="mt-6 bg-ink px-6 py-3.5 text-[12px] font-semibold tracking-[0.12em] text-panel uppercase transition-colors hover:bg-ink-soft"
      >
        Get a Quote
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
    <label className="block text-xs font-medium tracking-wide text-muted">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="mt-2 w-full border border-line bg-paper px-3 py-3 text-sm text-ink outline-none focus:border-ink"
      />
    </label>
  );
}
