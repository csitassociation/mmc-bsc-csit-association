import { CollaborationArt, CommunityArt, InnovationArt } from "../art";
import { SectionHeading } from "../ui";

const values = [
  {
    title: "Community",
    Art: CommunityArt,
    text: "A strong, inclusive community of B.Sc. CSIT students where every member feels welcomed, valued, and encouraged to thrive.",
  },
  {
    title: "Collaboration",
    Art: CollaborationArt,
    text: "Teamwork, cooperation and knowledge-sharing are at the heart of everything we do. Together, we achieve more.",
  },
  {
    title: "Innovation",
    Art: InnovationArt,
    text: "Through competitions, hackathons and projects we push members to explore new ideas and the boundaries of technology.",
  },
];

export function Values() {
  return (
    <section className="py-24 border-t md:py-32 bg-white/40 border-ink/10">
      <div className="container-x">
        <SectionHeading title={<>What we <em>stand</em> for.</>} />
        <div className="grid gap-6 md:grid-cols-3">
          {values.map(({ title, Art, text }, i) => (
            <article
              key={title}
              data-reveal
              style={{ "--d": `${i * 120}ms` }}
              className="relative p-8 transition duration-500 border group border-ink/10 bg-paper hover:-translate-y-2 hover:border-ink/25 hover:shadow-2xl hover:shadow-ink/10"
            >
              <span className="absolute text-sm font-pixel top-6 right-8 text-ink/30">0{i + 1}</span>
              <Art className="w-full h-48 mb-6" delay={i * 150} />
              <h3 className="font-serif text-3xl">{title}</h3>
              <p className="mt-4 leading-relaxed text-ink/65">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
