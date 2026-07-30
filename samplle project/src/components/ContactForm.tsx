"use client";

import { useState, type FormEvent } from "react";
import { serviceOptions, site } from "@/lib/site";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const phone = String(form.get("phone") || "");
    const service = String(form.get("service") || "");
    const message = String(form.get("message") || "");

    const subject = encodeURIComponent(`Quote request from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\n\n${message}`,
    );

    window.location.href = `${site.emailHref}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Name" name="name" required />
        <Field label="Email" name="email" type="email" required />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Phone Number" name="phone" type="tel" required />
        <label className="block">
          <span className="mb-2 block text-xs tracking-[0.18em] uppercase text-pg-forest/70">
            Service Required
          </span>
          <select
            name="service"
            required
            className="field"
            defaultValue=""
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-xs tracking-[0.18em] uppercase text-pg-forest/70">
          Message
        </span>
        <textarea name="message" rows={5} required className="field resize-y" />
      </label>
      <button type="submit" className="btn-primary">
        Submit
      </button>
      {status === "sent" ? (
        <p className="text-sm text-pg-forest">
          Opening your email app so you can send the request to {site.email}.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs tracking-[0.18em] uppercase text-pg-forest/70">
        {label}
      </span>
      <input name={name} type={type} required={required} className="field" />
    </label>
  );
}
