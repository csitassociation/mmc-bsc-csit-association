import { PageHeader } from "../components/ui";
import { getContent, getNotices } from "@/lib/api";
import { formatDate, paragraphs, rich } from "@/lib/rich";

export const metadata = { title: "Notices - MMC - B.Sc. CSIT Association" };

export default async function Page() {
  const [c, notices] = await Promise.all([getContent(), getNotices()]);
  return (
    <>
      <PageHeader title="Notices">{rich(c("notices.intro"))}</PageHeader>
      <section className="py-16 container-x md:py-24">
        {notices.length === 0 ? (
          <p className="font-serif text-2xl italic text-ink/50">No notices right now.</p>
        ) : (
          <ol className="max-w-3xl border-t border-ink/15">
            {notices.map((n, i) => (
              <li key={n.id} id={`notice-${n.id}`} data-reveal style={{ "--d": `${Math.min(i, 5) * 60}ms` }} className="py-8 border-b border-ink/15">
                <p className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-ink/50">
                  {n.pinned && <span className="px-2 py-0.5 text-white bg-leaf tracking-wider">Pinned</span>}
                  <time dateTime={n.created_at}>{formatDate(n.created_at.slice(0, 10))}</time>
                  {n.author && <span>· {n.author}</span>}
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">{n.title}</h2>
                {n.body && (
                  <div className="mt-4 space-y-4 leading-relaxed text-ink/75">
                    {paragraphs(n.body).map((p, j) => <p key={j}>{rich(p)}</p>)}
                  </div>
                )}
              </li>
            ))}
          </ol>
        )}
      </section>
    </>
  );
}
