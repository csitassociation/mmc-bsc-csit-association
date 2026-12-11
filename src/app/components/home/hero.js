import Link from "next/link";
import { BoardDiagram } from "../art";

const keywords = ["Workshops", "Hackathons", "IT Audit", "CSRD", "Seminars", "Clubs", "Mentorship", "Coding Contests", "Community"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden -mt-[77px] pt-[77px]">
      <div className="absolute inset-0 blueprint" aria-hidden="true" />

      <div className="relative grid items-center gap-12 pt-16 pb-20 container-x md:pt-24 md:pb-28 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h1 className="font-serif text-[13vw] leading-[.95] tracking-tighter fade-in-up delay-100 sm:text-7xl">
            Learn fast.
            <br />
            Build often.
            <br />
            <em className="text-leaf">Lead together.</em>
          </h1>
          <p className="max-w-xl mt-8 text-lg leading-relaxed fade-in-up delay-200 text-ink/70">
            MMC - B.Sc. CSIT Association is the independent student governing body of B.Sc. CSIT at
            Mechi Multiple Campus: the community, resources and opportunities that carry you from first semester to career.
          </p>
          <div className="flex flex-wrap items-center gap-6 mt-10 fade-in-up delay-300">
            <Link href="/organization" className="join-btn join-btn--solid">Meet the committee</Link>
            <Link href="/contact" className="text-sm nav-link">
              Contact us <i className="ml-1 bi bi-arrow-right" />
            </Link>
          </div>
        </div>

        <div className="fade-in-up delay-300 wobble">
          <BoardDiagram className="w-full h-auto" />
        </div>
      </div>

      <div className="relative py-5 overflow-hidden border-y border-ink/10 bg-paper/60">
        <div className="marquee">
          {[...keywords, ...keywords].map((k, i) => (
            <span key={i} className="flex items-center gap-10 pr-10 font-serif text-2xl italic whitespace-nowrap text-ink/70 md:text-3xl">
              {k}
              <span className="text-base not-italic font-pixel text-leaf">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
