import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/lib/api";
import { rich } from "@/lib/rich";

export default async function Page() {
  const c = await getContent();
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 blueprint" aria-hidden="true" />
      <div className="relative flex flex-col items-center py-32 text-center container-x">
        <Image src="/assets/i/thank-you.svg" alt="" width={180} height={180} className="fade-in-up wobble" />
        <h1 className="mt-10 font-serif text-6xl tracking-tight fade-in-up delay-100 md:text-7xl">
          Thank <em className="text-leaf">you!</em>
        </h1>
        <p className="mt-6 text-lg fade-in-up delay-200 text-ink/65">
          {rich(c("clubs.thanks.text"))}
        </p>
        <Link href="/clubs" className="mt-10 join-btn fade-in-up delay-300">Back to clubs</Link>
      </div>
    </section>
  );
}
