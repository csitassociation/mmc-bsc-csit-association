import Link from "next/link";
import { PageHeader } from "../components/ui";

export default function Page() {
  return (
    <>
      <PageHeader title={<>About <em className="text-leaf">us</em></>} crumb="About">
        The independent student governing body of B.Sc. CSIT at Mechi Multiple Campus.
      </PageHeader>
      <section className="py-20 container-x md:py-28">
        <div data-reveal className="max-w-3xl space-y-6 text-lg leading-relaxed text-ink/75">
          <p>
            The MMC - B.Sc. CSIT Association is dedicated to the development and advancement of B.Sc. CSIT
            students, providing a supportive and inclusive community that nurtures growth, fosters
            collaboration, and promotes excellence in computer science and IT education.
          </p>
          <p>
            We organize workshops, seminars, guest lectures, coding competitions and hackathons, and
            facilitate industry connections, internships and mentorship programs.
          </p>
        </div>
        <Link data-reveal href="/organization" className="mt-10 join-btn join-btn--solid">Meet the committee</Link>
      </section>
    </>
  );
}
