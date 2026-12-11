"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { PageHeader } from "../components/ui";

const channels = [
  {
    icon: "bi-geo-alt",
    label: "Address",
    value: "Mechi Multiple Campus, Jhapa 57200, Koshi, Nepal",
    href: "https://maps.app.goo.gl/rk2PFUVEcHLKjch99",
    cta: "View directions",
  },
  { icon: "bi-telephone", label: "Phone", value: "+977 984-1192708", href: "tel:+9779841192708" },
  { icon: "bi-envelope", label: "Email", value: "mmcbsccsitassociation@gmail.com", href: "mailto:mmcbsccsitassociation@gmail.com" },
  { icon: "bi-facebook", label: "Facebook", value: "Facebook page", href: "https://www.facebook.com/mmsbsccsit/" },
];

export default function Page() {
  return (
    <>
      <PageHeader title={<>Get in <em className="text-leaf">touch</em></>} crumb="Contact">
        Questions about admissions, clubs, events or collaborations? Reach out through any channel below.
      </PageHeader>

      <section className="grid gap-10 py-20 container-x md:py-28 lg:grid-cols-2">
        <ul className="border-t border-ink/15">
          {channels.map((c, i) => (
            <li key={c.label} data-reveal style={{ "--d": `${i * 80}ms` }} className="border-b border-ink/15">
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center gap-6 py-6 group"
              >
                <span className="flex items-center justify-center w-12 h-12 text-lg transition border shrink-0 border-ink/20 group-hover:bg-ink group-hover:text-white">
                  <i className={`bi ${c.icon}`} />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block eyebrow">{c.label}</span>
                  <span className="block mt-1 font-serif text-xl break-words md:text-2xl">{c.value}</span>
                  {c.cta && <span className="block mt-1 text-sm text-leaf">{c.cta}</span>}
                </span>
                <i className="text-xl transition bi bi-arrow-up-right text-ink/30 group-hover:text-ink group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </li>
          ))}
        </ul>
        <ContactForm />
      </section>
    </>
  );
}

function ContactForm() {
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
      await fetch(
        "https://discordapp.com/api/webhooks/1394862548079345714/B3cLxq7d0UF3Upf1KPK_HAVTnwG5LmgjmIRXHS74WRJZ7pFGqmFStNE8ypEHd_RYZUpi",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            content: `**Name:** ${name}\n**Email:** ${email}\n**Message:** ${message}`,
          }),
        }
      );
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
