"use client";

import type { Dictionary } from "@/lib/dictionaries";
import { SITE } from "@/lib/contact";
import { useState, type FormEvent } from "react";

type Props = {
  dict: Dictionary;
};

export function InquiryForm({ dict }: Props) {
  const [name, setName] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const lines = [
      name && `Name: ${name}`,
      interest && `Product: ${interest}`,
      message && `Details: ${message}`,
    ].filter(Boolean);
    const text = lines.join("\n") || "Hello, I need help sourcing a product.";
    window.open(
      `${SITE.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="max-w-2xl">
        <h2 className="section-title text-2xl text-ink sm:text-4xl">
          {dict.inquiry.title}
        </h2>
        <p className="mt-3 text-muted">{dict.inquiry.subtitle}</p>
      </div>

      <form
        onSubmit={onSubmit}
        className="mt-8 max-w-xl space-y-4"
        noValidate
      >
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">
            {dict.inquiry.name}
          </span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={dict.inquiry.namePlaceholder}
            className="w-full rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-base text-ink outline-none transition focus:border-teal"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">
            {dict.inquiry.interest}
          </span>
          <input
            type="text"
            name="interest"
            required
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            placeholder={dict.inquiry.interestPlaceholder}
            className="w-full rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-base text-ink outline-none transition focus:border-teal"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">
            {dict.inquiry.message}
          </span>
          <textarea
            name="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={dict.inquiry.messagePlaceholder}
            className="w-full resize-y rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-base text-ink outline-none transition focus:border-teal"
          />
        </label>

        <button type="submit" className="btn-primary w-full sm:w-auto">
          {dict.inquiry.submit}
        </button>
        <p className="text-sm text-muted">{dict.inquiry.note}</p>
      </form>
    </section>
  );
}
