import Image from "next/image";
import Group from "../../../assets/081082.jpeg";
import { SectionHeading } from "../ui";
import { currentTenure } from "@/data/committee";

const stats = [
  { value: "2021", label: "Founded" },
  { value: String(currentTenure.leaders.length + currentTenure.executives.length), label: "Executive members" },
  { value: "5", label: "Student clubs" },
  { value: "1", label: "R&D centre (CSRD)" },
];

export default function Intro() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeading title={<>A community built <em>by</em> students, <em className="text-leaf">for</em> students.</>} />

        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div data-reveal className="space-y-6 text-lg leading-relaxed text-ink/75">
            <p>
              The MMC - B.Sc. CSIT Association is dedicated to the development and advancement of B.Sc. CSIT
              students. Our mission is to provide a supportive and inclusive community that nurtures growth,
              fosters collaboration, and promotes excellence in computer science and IT education.
            </p>
            <p>
              We organize workshops, seminars, and guest lectures; run coding competitions, hackathons and
              projects; and facilitate industry connections, internships, and mentorship for real job-market
              readiness. We curate resources and celebrate outstanding achievements through awards and scholarships.
            </p>
          </div>

          <div data-reveal style={{ "--d": "150ms" }} className="relative">
            <div className="absolute border -inset-3 border-ink/10 rotate-2" aria-hidden="true" />
            <Image
              src={Group}
              alt="MMC - B.Sc. CSIT Association members"
              placeholder="blur"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="relative w-full h-auto shadow-2xl shadow-ink/10"
            />
          </div>
        </div>

        <dl className="grid grid-cols-2 mt-20 border-t md:grid-cols-4 border-ink/10">
          {stats.map((s, i) => (
            <div key={s.label} data-reveal style={{ "--d": `${i * 100}ms` }} className="pt-8 pr-6">
              <dt className="eyebrow">{s.label}</dt>
              <dd className="mt-2 font-serif text-5xl md:text-6xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
