/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { PageHeader } from "../components/ui";
import { getContent, getEvents, mediaUrl } from "@/lib/api";
import { formatDate, rich } from "@/lib/rich";

export const metadata = { title: "Events - MMC - B.Sc. CSIT Association" };

export default async function Page() {
  const [c, events] = await Promise.all([getContent(), getEvents()]);
  return (
    <>
      <PageHeader title="Events">{rich(c("events.intro"))}</PageHeader>
      <section className="py-20 container-x md:py-28">
        {events.length === 0 ? (
          <p className="font-serif text-2xl italic text-ink/50">No events published yet. Check back soon.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((e, i) => (
              <Link
                key={e.id}
                href={`/events/${e.slug}`}
                data-reveal
                style={{ "--d": `${(i % 3) * 100}ms` }}
                className="flex flex-col overflow-hidden transition duration-500 border group border-ink/10 bg-white/50 hover:-translate-y-2 hover:border-ink/25 hover:shadow-2xl hover:shadow-ink/10"
              >
                <div className="overflow-hidden aspect-[4/3] bg-ink/5 blueprint">
                  {e.cover && (
                    <img src={mediaUrl(e.cover.thumb)} alt="" loading="lazy" className="object-cover w-full h-full transition duration-700 group-hover:scale-105" />
                  )}
                </div>
                <div className="flex flex-col flex-1 p-7">
                  <span className="text-xs font-pixel text-leaf">{formatDate(e.date)}</span>
                  <h2 className="mt-2 font-serif text-3xl leading-tight">{e.title}</h2>
                  {e.location && <p className="mt-2 text-sm text-ink/55"><i className="mr-2 bi bi-geo-alt" />{e.location}</p>}
                  <span className="mt-auto pt-6 text-xs uppercase tracking-[0.2em] text-ink/60">
                    {e.photo_count} photo{e.photo_count === 1 ? "" : "s"} <i className="inline-block ml-1 transition-transform bi bi-arrow-right group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
