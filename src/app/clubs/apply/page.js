"use client";

import FormfacadeEmbed from "@formfacade/embed-react";
import { useRouter } from "next/navigation";
import { PageHeader } from "../../components/ui";

export default function Page() {
  const router = useRouter();

  return (
    <>
      <PageHeader title="Club application" crumb="Clubs / Apply">
        Tell us which club you&apos;d like to join. We&apos;ll get back to you soon.
      </PageHeader>
      <section className="py-16 container-x">
        <div className="p-4 border border-ink/10 bg-white/70 md:p-8">
          <FormfacadeEmbed
            formFacadeURL="https://formfacade.com/include/100505887961654228177/form/1FAIpQLSf_VvVvYthmVvlP5tCSJlZawbcSBxBOJSlGa8iXW8a74DaBpQ/classic.js/?div=ff-compose"
            onSubmitForm={() => router.push("/clubs/apply/thank-you")}
          />
        </div>
      </section>
    </>
  );
}
