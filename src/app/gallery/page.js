import Link from "next/link";
import { PageHeader } from "../components/ui";
import PhotoGrid from "../components/PhotoGrid";
import { getContent, getEvents, getGallery, getGalleryYears } from "@/lib/api";
import { rich } from "@/lib/rich";

export const metadata = { title: "Gallery - MMC - B.Sc. CSIT Association" };

export default async function Page({ searchParams }) {
  const [c, years, events] = await Promise.all([getContent(), getGalleryYears(), getEvents()]);
  const year = years.includes(Number(searchParams.year)) ? Number(searchParams.year) : years[0];
  const photos = year ? await getGallery(year) : [];

  // Group the year's photos by event; event-less photos go last under "Moments".
  const groups = [];
  for (const p of photos) {
    const key = p.event_id ?? "none";
    let g = groups.find((x) => x.key === key);
    if (!g) groups.push((g = { key, event: events.find((e) => e.id === p.event_id), photos: [] }));
    g.photos.push(p);
  }
  groups.sort((a, b) => (a.key === "none") - (b.key === "none"));

  return (
    <>
      <PageHeader title="Gallery">{rich(c("gallery.intro"))}</PageHeader>
      <section className="py-16 container-x md:py-24">
        {years.length === 0 ? (
          <p className="font-serif text-2xl italic text-ink/50">No photos yet. Check back soon.</p>
        ) : (
          <>
            <nav aria-label="Years" className="flex flex-wrap gap-3 mb-14">
              {years.map((y) => (
                <Link
                  key={y}
                  href={`/gallery?year=${y}`}
                  aria-current={y === year ? "page" : undefined}
                  className={`px-5 py-2 border font-pixel transition ${y === year ? "bg-ink text-white border-ink" : "border-ink/20 hover:border-ink"}`}
                >
                  {y}
                </Link>
              ))}
            </nav>
            {groups.map((g) => (
              <div key={g.key} className="mb-20">
                <div data-reveal className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
                  <h2 className="font-serif text-3xl md:text-5xl">{g.event ? g.event.title : <em>Moments</em>}</h2>
                  {g.event && (
                    <Link href={`/events/${g.event.slug}`} className="text-sm nav-link">
                      About this event <i className="bi bi-arrow-right" />
                    </Link>
                  )}
                </div>
                <PhotoGrid photos={g.photos} />
              </div>
            ))}
          </>
        )}
      </section>
    </>
  );
}
