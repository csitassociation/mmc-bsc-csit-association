import { Mural } from "../art";
import { getContent } from "@/lib/api";
import { rich } from "@/lib/rich";

export async function Mission() {
  const c = await getContent();
  return (
    <section className="relative overflow-hidden border-y border-ink/10 bg-white/50">
      <Mural className="absolute inset-0 w-full h-full opacity-70" />
      {/* min-height matches the mural's 1440×900 aspect so nothing is cropped on desktop */}
      <div className="relative flex flex-col items-center justify-center py-40 text-center container-x md:min-h-[62.5vw] md:py-24">
        <h2 data-reveal style={{ "--d": "100ms" }} className="max-w-3xl font-serif text-4xl tracking-tight md:text-6xl leading-[1.05]">
          {rich(c("home.mission.title"))}
        </h2>
        <p data-reveal style={{ "--d": "200ms" }} className="max-w-xl mt-6 text-lg leading-relaxed text-ink/70">
          {rich(c("home.mission.text"))}
        </p>
        <p data-reveal style={{ "--d": "300ms" }} className="mt-8 text-2xl font-hand text-leaf">
          {c("home.mission.note")}
        </p>
      </div>
    </section>
  );
}
