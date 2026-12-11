import { MemberCard, PageHeader, SectionHeading } from "../components/ui";
import { archive, currentTenure, pastTenure } from "@/data/committee";

export default function Page() {
  return (
    <>
      <PageHeader title={<>Organization</>} crumb="Organization">
        The elected Executive Committee leads the association for one academic year. Meet the current
        team, and the people who came before them.
      </PageHeader>

      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            title={<>Executive Committee <em className="text-leaf">{currentTenure.label}</em></>}
          />

          <p data-reveal className="mb-6 eyebrow">Office bearers</p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {currentTenure.leaders.map((m, i) => (
              <MemberCard key={m.name} member={m} delay={i * 100} />
            ))}
          </div>

          <p data-reveal className="mt-20 mb-6 eyebrow">Executive members</p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {currentTenure.executives.map((m, i) => (
              <MemberCard key={m.name} member={m} delay={(i % 4) * 80} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t md:py-28 border-ink/10 bg-white/40">
        <div className="container-x">
          <SectionHeading
            title={<>Executive Committee <em>{pastTenure.label}</em></>}
          />
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {pastTenure.members.map((m, i) => (
              <MemberCard key={m.name} member={m} delay={(i % 6) * 60} sizes="(min-width: 1024px) 15vw, 45vw" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t md:py-28 border-ink/10">
        <div className="container-x">
          <SectionHeading title={<>Earlier <em>tenures</em></>} />
          <div className="border-t border-ink/15">
            {archive.map((t) => (
              <details key={t.label} data-reveal className="border-b group border-ink/15">
                <summary className="flex items-center justify-between py-6 list-none cursor-pointer [&::-webkit-details-marker]:hidden">
                  <span className="font-serif text-2xl transition-transform duration-300 md:text-4xl group-hover:translate-x-2">
                    Tenure {t.label} <span className="text-base text-ink/40">({t.ad} AD)</span>
                  </span>
                  <span className="flex items-center justify-center transition duration-300 border w-11 h-11 border-ink/20 group-open:rotate-45 group-open:bg-ink group-open:text-white">
                    <i className="bi bi-plus-lg" />
                  </span>
                </summary>
                <div className="pb-8 overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="eyebrow">
                      <tr>
                        <th className="py-3 pr-6 font-normal">#</th>
                        <th className="py-3 pr-6 font-normal">Name</th>
                        <th className="py-3 pr-6 font-normal">Batch</th>
                        <th className="py-3 font-normal">Designation</th>
                      </tr>
                    </thead>
                    <tbody>
                      {t.members.map(([name, role, batch], i) => (
                        <tr key={name + role} className="transition border-t border-ink/10 hover:bg-white/50">
                          <td className="py-3 pr-6 font-pixel text-ink/40">{String(i + 1).padStart(2, "0")}</td>
                          <td className="py-3 pr-6 font-serif text-lg whitespace-nowrap">{name}</td>
                          <td className="py-3 pr-6 text-ink/60">{batch}</td>
                          <td className="py-3 text-ink/60">{role}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
