import Image from "next/image";
import Group from "../../../assets/081082.jpeg";

export default function Intro() {
  return (
    <section className="py-12">
      <div className="container max-w-screen-xl mx-auto space-y-5">
        <h2 className="text-2xl font-medium uppercase font-oswald text-primary">
          About Us
        </h2>
        <div className="flex flex-col-reverse items-start gap-5 md:space-x-8 md:flex-row">
          <div className="text-base text-justify text-black">
            The MMC - BSc. CSIT Association is dedicated to the development and
            advancement of BSc. CSIT students. Our mission is to provide a
            supportive and inclusive community that nurtures growth, fosters
            collaboration, and promotes excellence in computer science and IT
            education. We organize workshops, seminars, and guest lectures to
            enhance technical skills. Through coding competitions, hackathons,
            and projects, we encourage innovation and problem-solving.
            <br />
            We facilitate industry connections, internships, and mentorship
            programs for practical experience and job market readiness. Our
            platform fosters collaboration, networking, and project-based
            learning. We curate valuable resources, study materials, and the
            latest advancements in computer science. We celebrate outstanding
            achievements through awards and scholarships.
          </div>
          <Image
            src={Group}
            alt="Association, Tenure 080/081"
            width={1500}
            height={1500}
            className="w-full rounded-md md:w-1/2 "
            draggable="false"
          />
        </div>
      </div>
    </section>
  );
}
