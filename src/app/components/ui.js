import Image from "next/image";
import Link from "next/link";
import noPhoto from "@/assets/tenure082083/fallback.png";

export function PageHeader({ title, crumb, children }) {
  return (
    <section className="relative overflow-hidden border-b border-ink/10">
      <div className="absolute inset-0 blueprint" aria-hidden="true" />
      <div className="relative pt-16 pb-14 container-x md:pt-24 md:pb-20">
        <nav aria-label="Breadcrumb" className="eyebrow fade-in-up">
          <Link href="/" className="nav-link hover:text-ink">Home</Link>
          <span className="mx-3">/</span>
          <span className="text-ink">{crumb ?? title}</span>
        </nav>
        <h1 className="mt-6 font-serif text-5xl tracking-tight fade-in-up delay-100 md:text-7xl">{title}</h1>
        {children && (
          <div className="max-w-2xl mt-6 text-lg leading-relaxed fade-in-up delay-200 text-ink/70">{children}</div>
        )}
      </div>
    </section>
  );
}

export function SectionHeading({ title, action }) {
  return (
    <div data-reveal className="flex flex-col gap-6 mb-12 md:flex-row md:items-end md:justify-between">
      <h2 className="font-serif text-4xl tracking-tight leading-[1.05] md:text-6xl">{title}</h2>
      {action}
    </div>
  );
}

export function MemberCard({ member, delay = 0, sizes = "(min-width: 1024px) 22vw, 45vw" }) {
  return (
    <figure data-reveal style={{ "--d": `${delay}ms` }} className="group">
      <div className="relative overflow-hidden border aspect-square border-ink/15 bg-white/40">
        <Image
          src={member.image || noPhoto}
          alt={member.name}
          fill
          sizes={sizes}
          placeholder={typeof (member.image || noPhoto) === "object" ? "blur" : "empty"}
          className="object-cover transition duration-700 ease-out grayscale-[35%] group-hover:scale-105 group-hover:grayscale-0"
        />
        <div className="absolute inset-0 transition duration-500 opacity-0 bg-gradient-to-t from-ink/50 to-transparent group-hover:opacity-100" />
      </div>
      <figcaption className="mt-4">
        <p className="font-serif text-lg leading-tight md:text-xl">{member.name}</p>
        <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-leaf">
          {member.role}
          {member.batch && <span className="text-ink/40"> · Batch {member.batch}</span>}
        </p>
      </figcaption>
    </figure>
  );
}
