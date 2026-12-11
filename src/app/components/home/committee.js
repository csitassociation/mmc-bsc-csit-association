import Image from "next/image";
import Link from "next/link";
import { MemberCard, SectionHeading } from "../ui";
import { currentTenure } from "@/data/committee";

export default function Committee() {
  return (
    <section className="py-24 border-t md:py-32 border-ink/10">
      <div className="container-x">
        <SectionHeading
          title={<>The people <em className="text-leaf">behind</em> it.</>}
          action={
            <Link href="/organization" className="self-start join-btn md:self-auto">
              Full committee <i className="bi bi-arrow-right" />
            </Link>
          }
        />

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {currentTenure.leaders.map((m, i) => (
            <MemberCard key={m.name} member={m} delay={i * 100} />
          ))}
        </div>

        <div data-reveal className="flex flex-col gap-6 pt-10 mt-14 border-t md:flex-row md:items-center border-ink/10">
          <div className="flex -space-x-3">
            {currentTenure.executives.map((m) => (
              <Image
                key={m.name}
                src={m.image}
                alt={m.name}
                title={m.name}
                width={48}
                height={48}
                className="relative object-cover w-12 h-12 transition border-2 round border-paper hover:-translate-y-1 hover:z-10"
              />
            ))}
          </div>
          <p className="text-ink/60">
            + {currentTenure.executives.length} executive members working on events, clubs, IT audit and outreach.
          </p>
        </div>
      </div>
    </section>
  );
}
