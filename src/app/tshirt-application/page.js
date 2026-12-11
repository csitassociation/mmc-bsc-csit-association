import { PageHeader } from "../components/ui";
import { getContent } from "@/lib/api";
import { rich } from "@/lib/rich";

export default async function Page() {
  const c = await getContent();
  return (
    <>
      <PageHeader title="T-shirt application" crumb="T-shirt">
        {rich(c("tshirt.intro"))}
      </PageHeader>
      <section className="py-16 container-x">
        <div data-reveal className="overflow-hidden border border-ink/10 bg-white h-[calc(100vh-200px)]">
          <iframe src="https://forms.gle/ree2sa2T7t53XWeD7" title="T-shirt application form" className="w-full h-full">
            Loading…
          </iframe>
        </div>
      </section>
    </>
  );
}

export const metadata = {
  title: "T-shirt Application - MMC - B.Sc. CSIT Association",
  description: "Apply for Departmental T-shirt of B.Sc. CSIT at Mechi Multiple Campus.",
  openGraph: {
    type: "website",
    locale: "en_IE",
    title: "T-shirt Application - MMC - B.Sc. CSIT Association",
    description: "Apply for Departmental T-shirt of B.Sc. CSIT at Mechi Multiple Campus.",
    images: ["/tshirt-og.png"],
  },
};
