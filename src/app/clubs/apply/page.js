import { PageHeader } from "../../components/ui";
import ClubForm from "./form";
import { getContent } from "@/lib/api";
import { rich } from "@/lib/rich";

export default async function Page() {
  const c = await getContent();
  return (
    <>
      <PageHeader title="Club application" crumb="Clubs / Apply">
        {rich(c("clubs.apply.intro"))}
      </PageHeader>
      <section className="py-16 container-x">
        <div data-reveal className="p-4 border border-ink/10 bg-white/70 md:p-8">
          <ClubForm />
        </div>
      </section>
    </>
  );
}
