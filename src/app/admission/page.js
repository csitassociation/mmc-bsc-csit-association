import Link from "next/link";
import { PageHeader } from "../components/ui";

const steps = [
  { title: "Entrance examination", text: "Conducted by the Institute of Science and Technology (IOST), Tribhuvan University. 100 marks, in English." },
  { title: "Interview", text: "Conducted by the Department of B.Sc. CSIT at the Mechi Multiple Campus premises." },
  { title: "Mock tests", text: "The association regularly runs mock entrance tests on campus for applicants. Follow our socials for dates." },
];

export default function Page() {
  return (
    <>
      <PageHeader title="Admission">
        Applications to study B.Sc. CSIT at Mechi Multiple Campus are currently open.
      </PageHeader>

      <section className="py-20 container-x md:py-28">
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal style={{ "--d": `${i * 120}ms` }} className="p-8 border border-ink/10 bg-white/50">
              <span className="text-sm font-pixel text-leaf">Step 0{i + 1}</span>
              <h2 className="mt-3 font-serif text-3xl">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-ink/65">{s.text}</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="flex flex-wrap gap-6 mt-14">
          <Link href="/contact" className="join-btn join-btn--solid">Contact us</Link>
          <a href="https://facebook.com/mmcbsccsit" target="_blank" rel="noopener noreferrer" className="join-btn">
            <i className="bi bi-facebook" /> Facebook
          </a>
          <a href="mailto:mail@csitassociation.org" className="join-btn">
            <i className="bi bi-envelope" /> Email
          </a>
        </div>
      </section>
    </>
  );
}
