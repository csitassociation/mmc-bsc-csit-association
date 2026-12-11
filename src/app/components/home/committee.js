import Image from "next/image";
import Link from "next/link";
import { MemberCard, SectionHeading } from "../ui";
import noPhoto from "@/assets/tenure082083/fallback.png";
import { getCommittee, getContent } from "@/lib/api";
import { rich } from "@/lib/rich";

export default async function Committee() {
  const [c, { leaders, executives }] = await Promise.all([getContent(), getCommittee()]);
  return (
    <section className="py-24 border-t md:py-32 border-ink/10">
      <div className="container-x">
        <SectionHeading
          title={rich(c("home.committee.title"))}
          action={
            <Link href="/organization" className="self-start join-btn md:self-auto">
              Full committee <i className="bi bi-arrow-right" />
            </Link>
          }
        />

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {leaders.map((m, i) => (
            <MemberCard key={m.id ?? m.name} member={m} delay={i * 100} />
          ))}
        </div>

        {executives.length > 0 && (
          <div data-reveal className="flex flex-col gap-6 pt-10 mt-14 border-t md:flex-row md:items-center border-ink/10">
            <div className="flex -space-x-3">
              {executives.map((m) => (
                <Image
                  key={m.id ?? m.name}
                  src={m.image || noPhoto}
                  alt={m.name}
                  title={m.name}
                  width={48}
                  height={48}
                  className="relative object-cover w-12 h-12 transition border-2 round border-paper hover:-translate-y-1 hover:z-10"
                />
              ))}
            </div>
            <p className="text-ink/60">+ {executives.length} {c("home.committee.note")}</p>
          </div>
        )}
      </div>
    </section>
  );
}
