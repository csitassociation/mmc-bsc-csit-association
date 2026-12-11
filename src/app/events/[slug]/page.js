import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "../../components/ui";
import PhotoGrid from "../../components/PhotoGrid";
import { getEvent } from "@/lib/api";
import { formatDate, paragraphs, rich } from "@/lib/rich";

export async function generateMetadata({ params }) {
  const event = await getEvent(params.slug);
  return { title: `${event?.title ?? "Event"} - MMC - B.Sc. CSIT Association` };
}

export default async function Page({ params }) {
  const event = await getEvent(params.slug);
  if (!event) notFound();

  return (
    <>
      <PageHeader title={event.title} crumb="Events">
        {[formatDate(event.date), event.location].filter(Boolean).join(" · ")}
      </PageHeader>
      <section className="py-20 container-x md:py-28">
        {event.description && (
          <div data-reveal className="max-w-3xl mb-16 space-y-6 text-lg leading-relaxed text-ink/75">
            {paragraphs(event.description).map((p, i) => <p key={i}>{rich(p)}</p>)}
          </div>
        )}
        {event.photos.length > 0 && <PhotoGrid photos={event.photos} />}
        <Link href="/events" className="mt-16 join-btn">
          <i className="bi bi-arrow-left" /> All events
        </Link>
      </section>
    </>
  );
}
