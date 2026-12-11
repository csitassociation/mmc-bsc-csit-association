import Link from "next/link";
import { PageHeader } from "../components/ui";
import { getContent } from "@/lib/api";
import { lines, rich } from "@/lib/rich";

export default async function Page() {
  const c = await getContent();
  const steps = lines(c("admission.steps")).map(([title, text = ""]) => ({ title, text }));
  return (
    <>
      <PageHeader title="Admission">
        {rich(c("admission.intro"))}
      </PageHeader>

      <section className="py-20 container-x md:py-28">
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={i} data-reveal style={{ "--d": `${i * 120}ms` }} className="p-8 border border-ink/10 bg-white/50">
              <span className="text-sm font-pixel text-leaf">Step 0{i + 1}</span>
              <h2 className="mt-3 font-serif text-3xl">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-ink/65">{s.text}</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="flex flex-wrap gap-6 mt-14">
          <Link href="/contact" className="join-btn join-btn--solid">Contact us</Link>
          <a href={c("contact.facebook")} target="_blank" rel="noopener noreferrer" className="join-btn">
            <i className="bi bi-facebook" /> Facebook
          </a>
          <a href={`mailto:${c("contact.email")}`} className="join-btn">
            <i className="bi bi-envelope" /> Email
          </a>
        </div>
      </section>
    </>
  );
}
