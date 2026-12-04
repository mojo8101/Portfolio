"use client";

import { type FormEvent, useState } from "react";

export default function ContactForm() {
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          subject: formData.get("subject"),
          message: formData.get("message"),
        }),
      });

      if (!response.ok) {
        setErrorMessage(
          "Your message couldn’t be sent. Please try again later.",
        );
        return;
      }

      setSubmitted(true);
      setMessage("");
      form.reset();
    } catch {
      setErrorMessage(
        "Your message couldn’t be sent. Please check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="contact-box-glow flex min-h-[560px] min-w-0 items-center justify-center rounded-3xl border border-[#2DD4BF]/50 bg-[#0B2533]/75 p-8 text-center shadow-[0_0_30px_rgba(45,212,191,0.14)] backdrop-blur-xl">
        <div className="max-w-md">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#10B981]/30 bg-[#10B981]/10 text-3xl text-[#2DD4BF] shadow-[0_0_40px_rgba(16,185,129,0.12)]">
            ✓
          </div>
          <h2 className="text-3xl font-bold text-[#F0FDFA]">
            Message sent!
          </h2>
          <p className="mt-4 leading-7 text-[#94A3B8]">
            Thanks for reaching out. I&apos;ll get back to you as soon as
            possible.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
            }}
            className="mt-8 rounded-xl border border-[#1E4754] px-6 py-3 text-sm font-medium text-[#CBD5E1] transition-all duration-300 hover:border-[#2DD4BF] hover:bg-[#0D9488]/10 hover:text-[#2DD4BF]"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="contact-box-glow min-w-0 rounded-3xl border border-[#2DD4BF]/50 bg-[#0B2533]/75 p-6 shadow-[0_0_30px_rgba(13,148,136,0.18),0_24px_60px_rgba(0,0,0,0.35)] ring-1 ring-[#2DD4BF]/10 backdrop-blur-xl transition-all duration-300 hover:border-[#2DD4BF]/70 hover:shadow-[0_0_38px_rgba(45,212,191,0.22),0_24px_60px_rgba(0,0,0,0.35)] sm:p-8"
    >
      <div className="mb-8">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0D9488]/10 text-xl text-[#2DD4BF]">
            ↗
          </div>
          <h2 className="text-2xl font-semibold">Send a message</h2>
        </div>
        <p className="text-sm leading-6 text-[#94A3B8]">
          Fill out the form below and I&apos;ll get back to you.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Name"
          name="name"
          type="text"
          placeholder="Your name"
          required
        />
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          required
        />
        <div className="sm:col-span-2">
          <Input
            label="Phone number (optional)"
            name="phone"
            type="tel"
            placeholder="+1 (555) 123-4567"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="subject"
          className="mb-2 block text-sm font-medium text-[#CBD5E1]"
        >
          Subject
        </label>
        <select
          id="subject"
          name="subject"
          required
          defaultValue=""
          className="w-full rounded-xl border border-[#1E4754] bg-[#06141B] px-4 py-3 text-sm text-[#F0FDFA] outline-none transition-all duration-300 focus:border-[#2DD4BF] focus:ring-2 focus:ring-[#0D9488]/20"
        >
          <option value="" disabled>
            Choose a subject
          </option>
          <option value="project">Project inquiry</option>
          <option value="collaboration">Collaboration</option>
          <option value="question">General question</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="mt-5">
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-medium text-[#CBD5E1]"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          maxLength={1000}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Tell me a little about your project..."
          className="w-full resize-none rounded-xl border border-[#1E4754] bg-[#06141B] px-4 py-3 text-sm text-[#F0FDFA] outline-none transition-all duration-300 placeholder:text-[#64748B] focus:border-[#2DD4BF] focus:ring-2 focus:ring-[#0D9488]/20"
        />
        <div className="mt-2 text-right text-xs text-[#64748B]">
          {message.length}/1000
        </div>
      </div>

      {errorMessage && (
        <p role="alert" className="mt-4 text-sm text-red-300">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="group mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#14B8A6] px-6 py-3.5 font-semibold text-[#F0FDFA] transition-all duration-300 hover:from-[#14B8A6] hover:to-[#2DD4BF] hover:shadow-[0_0_40px_rgba(13,148,136,0.35)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Sending...
          </>
        ) : (
          <>
            Send message
            <span className="inline-flex shrink-0 items-center text-[#F0FDFA] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:translate-x-0.5">
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m22 2-7 20-4-9-9-4 20-7Z" />
                <path d="M22 2 11 13" />
              </svg>
            </span>
          </>
        )}
      </button>
    </form>
  );
}

function Input({
  label,
  name,
  type,
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type: "email" | "tel" | "text";
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-[#CBD5E1]"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-[#1E4754] bg-[#06141B] px-4 py-3 text-sm text-[#F0FDFA] outline-none transition-all duration-300 placeholder:text-[#64748B] focus:border-[#2DD4BF] focus:ring-2 focus:ring-[#0D9488]/20"
      />
    </div>
  );
}
