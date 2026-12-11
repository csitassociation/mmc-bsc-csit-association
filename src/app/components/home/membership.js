import Link from "next/link";
import { SectionHeading } from "../ui";

const tiers = [
  {
    name: "General",
    eligibility: "Being a student of B.Sc. CSIT at MMC: automatic, per Legislation Article IV §2.",
    perks: [
      "Access to association activities, workshops, resources and networking.",
      "Take part in coding competitions, hackathons and projects.",
      "Stay updated with industry trends and opportunities in CS & IT.",
    ],
  },
  {
    name: "Executive",
    eligibility: "Application during the Annual General Meeting (AGM).",
    perks: [
      "Hold leadership positions and shape the association's initiatives.",
      "Plan and organize events, workshops and other activities.",
      "Build leadership skills and connect with industry professionals.",
    ],
    featured: true,
  },
];

export default function Membership() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeading title={<>Be <em className="text-leaf">part</em> of it.</>} />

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
                {t.perks.map((p) => (
                  <li key={p} className={`flex gap-3 ${t.featured ? "text-white/80" : "text-ink/75"}`}>
                    <i className={`bi bi-check2 ${t.featured ? "text-emerald-300" : "text-leaf"}`} />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div data-reveal className="relative p-10 mt-20 overflow-hidden text-center border border-ink/10 md:p-16">
          <div className="absolute inset-0 blueprint" aria-hidden="true" />
          <h3 className="relative font-serif text-4xl tracking-tight md:text-6xl">
            Have a question? <em className="text-leaf">Let&apos;s talk.</em>
          </h3>
          <p className="relative max-w-xl mx-auto mt-4 text-ink/65">
            Admissions, clubs, events or collaborations: our inbox is open.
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
