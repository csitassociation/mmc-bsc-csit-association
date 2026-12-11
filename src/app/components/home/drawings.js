import { Mural } from "../art";

export function Mission() {
  return (
    <section className="relative overflow-hidden border-y border-ink/10 bg-white/50">
      <Mural className="absolute inset-0 w-full h-full opacity-70" />
      {/* min-height matches the mural's 1440×900 aspect so nothing is cropped on desktop */}
      <div className="relative flex flex-col items-center justify-center py-40 text-center container-x md:min-h-[62.5vw] md:py-24">
        <h2 data-reveal style={{ "--d": "100ms" }} className="max-w-3xl font-serif text-4xl tracking-tight md:text-6xl leading-[1.05]">
          Bridge <em className="text-leaf">curiosity</em> and capability.
        </h2>
        <p data-reveal style={{ "--d": "200ms" }} className="max-w-xl mt-6 text-lg leading-relaxed text-ink/70">
          Structured learning, hands-on build sessions and real campus projects, so every B.Sc. CSIT
          student at Mechi Multiple Campus can learn, build and lead.
        </p>
        <p data-reveal style={{ "--d": "300ms" }} className="mt-8 text-2xl font-hand text-leaf">
          ~ ship what matters ~
        </p>
      </div>
    </section>
  );
}
