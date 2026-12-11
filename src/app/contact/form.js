"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async ({ name, email, message }) => {
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error(`contact ${res.status}`);
      reset();
      setSent(true);
    } catch {
      // Network failure: keep the user's input so they can retry.
    } finally {
      setSending(false);
    }
  };

  const Error = ({ field }) =>
    errors[field] ? <p className="mt-2 text-sm italic text-red-700">{errors[field].message}</p> : null;

  return (
    <form
      data-reveal
      style={{ "--d": "150ms" }}
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5 p-8 border border-ink/10 bg-white/50 md:p-10"
    >
      <h2 className="font-serif text-4xl">Drop us a line.</h2>
      <div>
        <label htmlFor="name" className="eyebrow">Full name</label>
        <input
          id="name"
          type="text"
          className="mt-2 field"
          {...register("name", {
            required: { value: true, message: "You need to enter your full name." },
            pattern: { value: /^[a-zA-Z]+\s[a-zA-Z]+$/, message: "Please enter your FULL name." },
          })}
        />
        <Error field="name" />
      </div>
      <div>
        <label htmlFor="email" className="eyebrow">Email</label>
        <input
          id="email"
          type="email"
          className="mt-2 field"
          {...register("email", {
            required: { value: true, message: "You need to enter your email." },
            pattern: { value: /^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i, message: "Please enter a valid email address." },
          })}
        />
        <Error field="email" />
      </div>
      <div>
        <label htmlFor="message" className="eyebrow">Message</label>
        <textarea
          id="message"
          rows="5"
          className="mt-2 resize-none field"
          {...register("message", { required: { value: true, message: "You need to enter your message." } })}
        />
        <Error field="message" />
      </div>
      {sent && <p className="text-sm italic text-leaf">Message received. We&apos;ll get back to you as soon as possible.</p>}
      <button disabled={sending} className="justify-center join-btn join-btn--solid disabled:opacity-60">
        {sending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
