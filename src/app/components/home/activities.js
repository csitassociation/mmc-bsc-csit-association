import Image from "next/image";
import ITAudit from "../../../assets/itaudit.png";
import CSRD from "../../../assets/csrdinvert.png";
import Clubs from "../../../assets/clubs.png";
import { SectionHeading } from "../ui";
import { getContent } from "@/lib/api";
import { rich } from "@/lib/rich";

const media = [
  { image: ITAudit },
  { image: CSRD, link: "https://csrd.csitassociation.org/" },
  { image: Clubs, link: "/clubs" },
];

export default async function Activities() {
  const c = await getContent();
  const activities = media.map((m, i) => ({
    ...m,
    title: c(`home.activities.${i + 1}.title`),
    description: c(`home.activities.${i + 1}.text`),
  }));
  return (
    <section className="py-24 text-white md:py-32 bg-ink">
      <div className="container-x">
        <SectionHeading title={rich(c("home.activities.title"), "text-emerald-300")} />

        <div className="grid gap-6 md:grid-cols-3">
          {activities.map((a, i) => {
            const Tag = a.link ? "a" : "div";
            return (
              <Tag
                key={i}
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
                  <p className="flex-1 mt-3 leading-relaxed text-white/60">{rich(a.description, "text-emerald-300")}</p>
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
