// "use client";

// import { FormEvent, useState } from "react";
// import { services } from "@/lib/content";
// import { site } from "@/lib/site";

// export function ContactForm() {
//   const [sent, setSent] = useState(false);
//   const [sending, setSending] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   async function onSubmit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();
//     setSending(true);
//     setError(null);

//     const data = new FormData(event.currentTarget);
//     const name = String(data.get("name") || "").trim();
//     const company = String(data.get("company") || "").trim();
//     const email = String(data.get("email") || "").trim();
//     const phone = String(data.get("phone") || "").trim();
//     const service = String(data.get("service") || "").trim();
//     const message = String(data.get("message") || "").trim();

//     try {
//       const response = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//         },
//         body: JSON.stringify({
//           _subject: `Quote request — ${company || name}`,
//           Name: name,
//           Company: company,
//           Email: email,
//           Phone: phone || "—",
//           Service: service,
//           Message: message,
//         }),
//       });

//       if (!response.ok) {
//         throw new Error("Failed to send");
//       }

//       setSent(true);
//     } catch {
//       setError(`Could not send right now. Please email us directly at ${site.email} or message us on WhatsApp.`);
//     } finally {
//       setSending(false);
//     }
//   }

//   if (sent) {
//     return (
//       <div className="border border-line bg-panel p-6 sm:p-8">
//         <p className="font-display text-[1.5rem] leading-[1.2] font-normal tracking-[-0.025em]">
//           Quote request sent.
//         </p>
//         <p className="mt-3 text-sm leading-6 text-muted">
//           Thank you! Your enquiry has been sent to {site.email}. We will get back to you shortly.
//         </p>
//         <button
//           type="button"
//           onClick={() => setSent(false)}
//           className="mt-6 text-sm underline underline-offset-4"
//         >
//           Write another request
//         </button>
//       </div>
//     );
//   }

//   return (
//     <form
//       onSubmit={onSubmit}
//       className="border border-line bg-panel p-6 shadow-[0_16px_40px_rgba(23,23,22,0.06)] sm:p-8"
//     >
//       <div className="grid gap-5 sm:grid-cols-2">
//         <Field label="Name" name="name" autoComplete="name" />
//         <Field label="Company" name="company" autoComplete="organization" />
//         <Field label="Email" name="email" type="email" autoComplete="email" />
//         <Field label="Phone" name="phone" type="tel" autoComplete="tel" required={false} />
//       </div>

//       <label className="mt-5 block text-xs font-medium tracking-wide text-muted">
//         Service
//         <select
//           name="service"
//           required
//           defaultValue=""
//           className="mt-2 w-full border border-line bg-paper px-3 py-3 text-sm text-ink outline-none focus:border-ink"
//         >
//           <option value="" disabled>
//             Select a service
//           </option>
//           {services.map((service) => (
//             <option key={service.title} value={service.title}>
//               {service.title}
//             </option>
//           ))}
//         </select>
//       </label>

//       <label className="mt-5 block text-xs font-medium tracking-wide text-muted">
//         Project details
//         <textarea
//           name="message"
//           required
//           rows={5}
//           placeholder="Site address, approximate area, and what you need done."
//           className="mt-2 w-full resize-y border border-line bg-paper px-3 py-3 text-sm text-ink outline-none placeholder:text-ink/35 focus:border-ink"
//         />
//       </label>

//       {error && (
//         <p className="mt-4 text-sm text-red-600">{error}</p>
//       )}
//       <button
//         type="submit"
//         disabled={sending}
//         className="mt-6 bg-ink px-6 py-3.5 text-[12px] font-semibold tracking-[0.12em] text-panel uppercase transition-colors hover:bg-ink-soft disabled:opacity-60"
//       >
//         {sending ? "Sending..." : "Get a Quote"}
//       </button>
//     </form>
//   );
// }

// function Field({
//   label,
//   name,
//   type = "text",
//   autoComplete,
//   required = true,
// }: {
//   label: string;
//   name: string;
//   type?: string;
//   autoComplete?: string;
//   required?: boolean;
// }) {
//   return (
//     <label className="block text-xs font-medium tracking-wide text-muted">
//       {label}
//       <input
//         name={name}
//         type={type}
//         required={required}
//         autoComplete={autoComplete}
//         className="mt-2 w-full border border-line bg-paper px-3 py-3 text-sm text-ink outline-none focus:border-ink"
//       />
//     </label>
//   );
// }



"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/lib/content";
import { site } from "@/lib/site";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSending(true);
    setError(null);

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") || "").trim();
    const company = String(data.get("company") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const service = String(data.get("service") || "").trim();
    const message = String(data.get("message") || "").trim();

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${site.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `Quote Request - ${company || name}`,
            _template: "table",
            Name: name,
            Company: company,
            Email: email,
            Phone: phone || "Not provided",
            Service: service,
            Message: message,
          }),
        }
      );

      const result = await response.json();

      if (
        !response.ok ||
        result.success === false ||
        result.success === "false"
      ) {
        throw new Error(result.message || "Submission failed");
      }

      setSent(true);
      form.reset();

    } catch (err) {
      console.error("Contact form error:", err);

      setError(
        `Could not send right now. Please email us directly at ${site.email} or message us on WhatsApp.`
      );
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="border border-line bg-panel p-6 sm:p-8">
        <p className="font-display text-[1.5rem] leading-[1.2] font-normal tracking-[-0.025em]">
          Thank you for reaching out.
        </p>

        <p className="mt-3 text-sm leading-6 text-muted">
          Your enquiry has been sent successfully to {site.email}.
          Our team will get back to you shortly.
        </p>

        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 text-sm underline underline-offset-4"
        >
          Send another enquiry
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

        <Field
          label="Company"
          name="company"
          autoComplete="organization"
        />

        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
        />

        <Field
          label="Phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required={false}
        />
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

      {error && (
        <p className="mt-4 text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="mt-6 bg-ink px-6 py-3.5 text-[12px] font-semibold tracking-[0.12em] text-panel uppercase transition-colors hover:bg-ink-soft disabled:opacity-60"
      >
        {sending ? "Sending..." : "Get a Quote"}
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
