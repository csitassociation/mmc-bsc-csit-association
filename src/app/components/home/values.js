import { CollaborationArt, CommunityArt, InnovationArt } from "../art";
import { SectionHeading } from "../ui";
import { getContent } from "@/lib/api";
import { rich } from "@/lib/rich";

const arts = [CommunityArt, CollaborationArt, InnovationArt];

export async function Values() {
  const c = await getContent();
  const values = arts.map((Art, i) => ({
    Art,
    title: c(`home.values.${i + 1}.title`),
    text: c(`home.values.${i + 1}.text`),
  }));
  return (
    <section className="py-24 border-t md:py-32 bg-white/40 border-ink/10">
      <div className="container-x">
        <SectionHeading title={rich(c("home.values.title"))} />
        <div className="grid gap-6 md:grid-cols-3">
          {values.map(({ title, Art, text }, i) => (
            <article
              key={i}
              data-reveal
              style={{ "--d": `${i * 120}ms` }}
              className="relative p-8 transition duration-500 border group border-ink/10 bg-paper hover:-translate-y-2 hover:border-ink/25 hover:shadow-2xl hover:shadow-ink/10"
            >
              <span className="absolute text-sm font-pixel top-6 right-8 text-ink/30">0{i + 1}</span>
              <Art className="w-full h-48 mb-6" delay={i * 150} />
              <h3 className="font-serif text-3xl">{title}</h3>
              <p className="mt-4 leading-relaxed text-ink/65">{rich(text)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
