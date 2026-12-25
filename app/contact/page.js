"use client";

import { useState, useCallback } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const SUBJECT_OPTIONS = [
    "Suggestion",
    "Complaint",
    "Query",
    "Partnership",
    "Other",
  ];

  const handleChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    },
    []
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(
          json.error || "Something went wrong. Please try again later."
        );
        return;
      }

      setStatus("success");

      // Open the visitor's email client with a prefilled message.
      // The support address is assembled at runtime so it is not rendered
      // as plain text on the page.
      const parts = ["contact", "drawsoundly", "space"];
      const supportEmail = `contact@${parts.join(".")}`;
      const subject = encodeURIComponent(
        `[Audiophile Contact] ${formData.subject}`
      );
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.location.href = `mailto:${supportEmail}?subject=${subject}&body=${body}`;
    } catch (err) {
      setStatus("error");
      setErrorMessage("Unable to send your message. Please try again later.");
    }
  };

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <p className="text-xs font-bold uppercase tracking-[1.6px] text-[var(--muted)]">
          Get in touch
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Contact Audiophile
        </h1>
        <p className="mt-4 max-w-md mx-auto text-sm leading-7 text-[var(--muted)]">
          Have a suggestion, complaint, or query? Fill out the form below and we&rsquo;ll
          get back to you as soon as possible.
        </p>
      </header>

      {status === "success" ? (
        <div className="flex flex-col items-center justify-center text-center rounded-xl border border-[var(--border-subtle)] bg-[var(--background)] p-10 shadow-[var(--shadow-medium)]">
          <span
            aria-hidden="true"
            className="mb-4 text-6xl text-[var(--accent)]"
          >
            ✓
          </span>
          <h2 className="text-xl font-bold text-[var(--foreground)]">
            Message received
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Thank you for reaching out. Your email client should open shortly.
          </p>
          <button
            onClick={() => {
              setStatus("idle");
              setFormData({ name: "", email: "", subject: "", message: "" });
            }}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-2 text-xs font-bold uppercase tracking-[1.4px] text-[var(--accent-text)] shadow-sm transition hover:brightness-110"
          >
            Send another
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--background)] p-6 shadow-[var(--shadow-medium)] sm:p-8"
        >
          {errorMessage && (
            <div
              role="alert"
              className="mb-4 rounded-lg border border-[#f3727f]/40 bg-[#f3727f]/10 p-3 text-xs font-medium text-[#f3727f]"
            >
              {errorMessage}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="text-[11px] font-bold uppercase tracking-[1.4px] text-[var(--muted)]"
              >
                Full name
              </label>
              <input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
                className="h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--background)] px-4 py-2 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 placeholder:text-[var(--muted)]/70"
                placeholder="John Doe"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-[11px] font-bold uppercase tracking-[1.4px] text-[var(--muted)]"
              >
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
                className="h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--background)] px-4 py-2 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 placeholder:text-[var(--muted)]/70"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <label
              htmlFor="subject"
              className="text-[11px] font-bold uppercase tracking-[1.4px] text-[var(--muted)]"
            >
              Subject
            </label>
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--background)] px-4 py-2 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 appearance-none"
            >
              <option value="" disabled>
                Select a topic
              </option>
              {SUBJECT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <label
              htmlFor="message"
              className="text-[11px] font-bold uppercase tracking-[1.4px] text-[var(--muted)]"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              required
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 placeholder:text-[var(--muted)]/70"
              placeholder="Tell us how we can help..."
            />
          </div>

          <div className="mt-6">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex w-full items-center justify-center rounded-full bg-[var(--accent)] px-8 py-3 text-xs font-bold uppercase tracking-[1.6px] text-[var(--accent-text)] shadow-[var(--shadow-medium)] transition hover:brightness-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "submitting" ? "Sending…" : "Send message"}
            </button>
          </div>

          <p className="mt-4 text-[10px] text-center text-[var(--muted)]">
            By sending a message you agree to our{" "}
            <a
              href="/terms"
              className="text-[var(--accent)] hover:underline"
            >
              Terms of Service
            </a>
            .
          </p>
        </form>
      )}
    </main>
  );
}
