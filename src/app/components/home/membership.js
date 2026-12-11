import Link from "next/link";
import { SectionHeading } from "../ui";
import { getContent } from "@/lib/api";
import { rich } from "@/lib/rich";

export default async function Membership() {
  const c = await getContent();
  const tiers = ["general", "executive"].map((k) => ({
    name: k[0].toUpperCase() + k.slice(1),
    eligibility: c(`home.membership.${k}.eligibility`),
    perks: c(`home.membership.${k}.perks`).split("\n").map((p) => p.trim()).filter(Boolean),
    featured: k === "executive",
  }));
  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeading title={rich(c("home.membership.title"))} />

        <div className="grid gap-6 md:grid-cols-2">
          {tiers.map((t, i) => (
            <article
              key={t.name}
              data-reveal
              style={{ "--d": `${i * 120}ms` }}
              className={`relative p-8 md:p-10 border transition duration-500 hover:-translate-y-1 ${
                t.featured ? "bg-ink text-white border-ink" : "bg-white/50 border-ink/10"
              }`}
            >
              <p className={`eyebrow ${t.featured ? "!text-white/50" : ""}`}>Membership</p>
              <h3 className="mt-3 font-serif text-5xl">{t.name}</h3>
              <p className={`mt-4 italic font-serif ${t.featured ? "text-white/70" : "text-ink/70"}`}>{t.eligibility}</p>
              <ul className="mt-8 space-y-4">
                {t.perks.map((p, i) => (
                  <li key={i} className={`flex gap-3 ${t.featured ? "text-white/80" : "text-ink/75"}`}>
                    <i className={`bi bi-check2 ${t.featured ? "text-emerald-300" : "text-leaf"}`} />
                    <span>{rich(p)}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div data-reveal className="relative p-10 mt-20 overflow-hidden text-center border border-ink/10 md:p-16">
          <div className="absolute inset-0 blueprint" aria-hidden="true" />
          <h3 className="relative font-serif text-4xl tracking-tight md:text-6xl">
            {rich(c("home.cta.title"))}
          </h3>
          <p className="relative max-w-xl mx-auto mt-4 text-ink/65">
            {c("home.cta.text")}
          </p>
          <div className="relative flex flex-wrap justify-center gap-6 mt-8">
            <Link href="/contact" className="join-btn join-btn--solid">Contact us</Link>
            <Link href="/clubs/apply" className="join-btn">Join a club</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
