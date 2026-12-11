import Image from "next/image";
import ITAudit from "../../../assets/itaudit.png";
import CSRD from "../../../assets/csrdinvert.png";
import Clubs from "../../../assets/clubs.png";
import { SectionHeading } from "../ui";

const activities = [
  {
    title: "MMC IT Audit",
    description:
      "An annual assessment of the IT infrastructure of Mechi Multiple Campus, conducted with the campus IT Department.",
    image: ITAudit,
  },
  {
    title: "CSRD",
    description:
      "The Center for Scientific Research and Development: research in software engineering and computer science, and software services for the local community.",
    image: CSRD,
    link: "https://csrd.csitassociation.org/",
  },
  {
    title: "Departmental Clubs",
    description:
      "Software, Security, AI, Art and Sports clubs, run by students for the extracurricular side of B.Sc. CSIT.",
    image: Clubs,
    link: "/clubs",
  },
];

export default function Activities() {
  return (
    <section className="py-24 text-white md:py-32 bg-ink">
      <div className="container-x">
        <SectionHeading title={<>What we <em className="text-emerald-300">do</em>.</>} />

        <div className="grid gap-6 md:grid-cols-3">
          {activities.map((a, i) => {
            const Tag = a.link ? "a" : "div";
            return (
              <Tag
                key={a.title}
                href={a.link}
                target={a.link?.startsWith("http") ? "_blank" : undefined}
                rel={a.link?.startsWith("http") ? "noopener noreferrer" : undefined}
                data-reveal
                style={{ "--d": `${i * 120}ms` }}
                className="flex flex-col overflow-hidden transition duration-500 border group border-white/10 bg-white/[.04] hover:-translate-y-2 hover:border-white/30 hover:bg-white/[.08]"
              >
                <div className="overflow-hidden aspect-[4/3]">
                  <Image
                    src={a.image}
                    alt=""
                    placeholder="blur"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover w-full h-full transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col flex-1 p-7">
                  <span className="text-xs font-pixel text-white/40">0{i + 1}</span>
                  <h3 className="mt-2 font-serif text-3xl">{a.title}</h3>
                  <p className="flex-1 mt-3 leading-relaxed text-white/60">{a.description}</p>
                  {a.link && (
                    <span className="mt-6 text-xs uppercase tracking-[0.2em] text-white/80">
                      Learn more <i className="ml-1 transition-transform bi bi-arrow-right group-hover:translate-x-1 inline-block" />
                    </span>
                  )}
                </div>
              </Tag>
            );
          })}
        </div>
      </div>
    </section>
  );
}
