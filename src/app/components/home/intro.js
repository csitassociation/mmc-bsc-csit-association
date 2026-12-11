import Image from "next/image";
import Group from "../../../assets/081082.jpeg";
import { SectionHeading } from "../ui";
import { getCommittee, getContent } from "@/lib/api";
import { lines, paragraphs, rich } from "@/lib/rich";

export default async function Intro() {
  const [c, { current }] = await Promise.all([getContent(), getCommittee()]);
  const stats = lines(c("home.stats").replace("{members}", String(current?.members.length ?? 0)));

  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeading title={rich(c("home.about.title"))} />

        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div data-reveal className="space-y-6 text-lg leading-relaxed text-ink/75">
            {paragraphs(c("home.about.text")).map((p, i) => <p key={i}>{rich(p)}</p>)}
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
          {stats.map(([value, label = ""], i) => (
            <div key={i} data-reveal style={{ "--d": `${i * 100}ms` }} className="pt-8 pr-6">
              <dt className="eyebrow">{label}</dt>
              <dd className="mt-2 font-serif text-5xl md:text-6xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
