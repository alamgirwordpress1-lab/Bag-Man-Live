"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";

const PHONE = "07730 196907";
const TEL = "tel:+447730196907";

type Status = "idle" | "sending" | "sent" | "error";

// The "id" values MUST match the field names in your Contact Form 7 form tags.
const FIELDS = [
  { id: "your-name", label: "Your name", type: "text", ph: "John Smith", required: true },
  { id: "your-phone", label: "Phone number", type: "tel", ph: "07...", required: true },
  { id: "your-email", label: "Email address", type: "email", ph: "you@email.com", required: true },
  {
    id: "your-address",
    label: "Address / postcode",
    type: "text",
    ph: "RM18 8...",
    required: true,
  },
];

export function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setMessage("");

    try {
      const formData = new FormData(e.currentTarget);

      const res = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.status === "mail_sent") {
        setStatus("sent");
        setMessage(data.message || "Thanks — we'll call you back within the hour.");
      } else {
        setStatus("error");
        setMessage(data.message || `Something went wrong. Please call us on ${PHONE}.`);
      }
    } catch {
      setStatus("error");
      setMessage(`Something went wrong. Please call us on ${PHONE}.`);
    }
  }

  return (
    <section id="quote" className="pb-20">
      <div className="container-page mx-auto max-w-3xl">
        <h2 className="text-4xl uppercase md:text-5xl">Get your free quote</h2>
        <p className="mt-3 text-muted-foreground">
          Fill this in and we&apos;ll call you back within the hour. Prefer to talk now? Call{" "}
          <a href={TEL} className="text-primary underline">
            {PHONE}
          </a>
          .
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-[var(--radius)] border border-border bg-card p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <div key={f.id}>
                <label htmlFor={f.id} className="font-display text-sm">
                  {f.label}
                </label>
                <input
                  id={f.id}
                  name={f.id}
                  type={f.type}
                  placeholder={f.ph}
                  required={f.required}
                  className="mt-1.5 w-full rounded-[var(--radius)] border border-input bg-background px-3 py-2.5 outline-none placeholder:text-muted-foreground focus:border-primary"
                />
              </div>
            ))}
          </div>

          <div className="mt-4">
            <label htmlFor="your-message" className="font-display text-sm">
              What do you need delivered or taken away?
            </label>
            <textarea
              id="your-message"
              name="your-message"
              rows={4}
              placeholder="e.g. 2 bulk bags of MOT Type 1 and take away 1 bag of soil"
              className="mt-1.5 w-full rounded-[var(--radius)] border border-input bg-background px-3 py-2.5 outline-none placeholder:text-muted-foreground focus:border-primary"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending" || status === "sent"}
            className="btn-primary mt-5 w-full text-lg disabled:opacity-60"
          >
            <MessageCircle className="size-5" />
            {status === "sending" ? "Sending..." : "Send my enquiry"}
          </button>

          {message && (
            <p
              className={`mt-3 text-sm ${status === "sent" ? "text-primary" : "text-destructive"}`}
            >
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
