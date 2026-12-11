import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "../components/ui";

const clubs = [
  { title: "Software Club", image: "/assets/clubs/4.png" },
  { title: "Security Club", image: "/assets/clubs/5.png" },
  { title: "Art Club", image: "/assets/clubs/6.png" },
  { title: "AI Club", image: "/assets/clubs/7.png" },
  { title: "Sports Club", image: "/assets/clubs/8.png" },
];

export default function Page() {
  return (
    <>
      <PageHeader title="Clubs">
        Student clubs formed under joint administration with the Department of B.Sc. CSIT, a platform to
        explore your interests and grow your skills, run by students under faculty guidance.
      </PageHeader>

      <section className="py-20 container-x md:py-28">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {clubs.map((c, i) => (
            <figure key={c.title} data-reveal style={{ "--d": `${(i % 3) * 100}ms` }} className="overflow-hidden border group border-ink/10 bg-white/50">
              <div className="overflow-hidden">
                <Image src={c.image} alt={c.title} width={500} height={500} className="w-full h-auto transition duration-700 group-hover:scale-105" />
              </div>
              <figcaption className="flex items-center justify-between px-6 py-5">
                <span className="font-serif text-2xl">{c.title}</span>
                <span className="text-xs font-pixel text-ink/40">0{i + 1}</span>
              </figcaption>
            </figure>
          ))}
          <Link
            href="/clubs/apply"
            data-reveal
            className="flex flex-col justify-between p-8 text-white transition duration-500 bg-ink hover:-translate-y-2 min-h-[16rem]"
          >
            <span className="eyebrow !text-white/50">Applications open</span>
            <span className="font-serif text-5xl leading-none">
              Join a <em className="text-emerald-300">club</em>
              <i className="block mt-4 text-3xl bi bi-arrow-up-right" />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
