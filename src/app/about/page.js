import Link from "next/link";
import { PageHeader } from "../components/ui";
import { getContent } from "@/lib/api";
import { paragraphs, rich } from "@/lib/rich";

export default async function Page() {
  const c = await getContent();
  return (
    <>
      <PageHeader title={<>About <em className="text-leaf">us</em></>} crumb="About">
        {rich(c("about.intro"))}
      </PageHeader>
      <section className="py-20 container-x md:py-28">
        <div data-reveal className="max-w-3xl space-y-6 text-lg leading-relaxed text-ink/75">
          {paragraphs(c("about.text")).map((p, i) => <p key={i}>{rich(p)}</p>)}
        </div>
        <Link data-reveal href="/organization" className="mt-10 join-btn join-btn--solid">Meet the committee</Link>
      </section>
    </>
  );
}
