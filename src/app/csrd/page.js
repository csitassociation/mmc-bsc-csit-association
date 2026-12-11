import { PageHeader } from "../components/ui";
import { getContent } from "@/lib/api";
import { rich } from "@/lib/rich";

const description =
  "Center for Scientific Research and Development (CSRD) is a research center established under the joint administration of the Department of B.Sc. CSIT and MMC - B.Sc. CSIT Association. The center is established to promote research activities among the students and faculty members of the department. The center is run by the students under the guidance of the faculty members.";

export default async function Page() {
  const c = await getContent();
  return (
    <>
      <PageHeader title="CSRD">{rich(c("csrd.subtitle"))}</PageHeader>
      <section className="py-20 container-x md:py-28">
        <p data-reveal className="max-w-3xl text-lg leading-relaxed text-ink/75">{rich(c("csrd.text"))}</p>
        <a
          data-reveal
          href="https://csrd.csitassociation.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 join-btn join-btn--solid"
        >
          Visit CSRD <i className="bi bi-arrow-up-right" />
        </a>
      </section>
    </>
  );
}

export const metadata = {
  title: "CSRD - MMC - B.Sc. CSIT Association",
  description,
  openGraph: {
    type: "website",
    locale: "en_IE",
    title: "CSRD - MMC - B.Sc. CSIT Association",
    description,
    images: ["/csrd-og.png"],
  },
};
