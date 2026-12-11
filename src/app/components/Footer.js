import Image from "next/image";
import Link from "next/link";
import Logo from "../../assets/logo.png";
import { Ridge } from "./art";
import { getContent } from "@/lib/api";
import { telHref } from "@/lib/rich";

export default async function Footer({ links }) {
  const c = await getContent();
  const columns = [
    { title: "Explore", links: links.footer_explore },
    { title: "Resources", links: links.footer_resources },
  ];
  return (
    <footer className="relative overflow-hidden text-white/90 bg-gradient-to-b from-ink to-black shimmer">
      <Ridge className="w-full h-24 mt-10 text-white/25 md:h-32" />
      <div className="pt-10 container-x md:pt-14">
        <div className="grid gap-12 md:grid-cols-[1.4fr_.8fr_.8fr_1fr]">
          <div data-reveal>
            <Image src={Logo} alt="" className="w-auto h-16 mb-6" />
            <p className="font-serif text-3xl leading-tight tracking-tight md:text-4xl">MMC - B.Sc. CSIT Association</p>
            <p className="mt-2 font-serif text-sm italic tracking-wider text-white/50">{c("footer.motto")}</p>
            <p className="max-w-sm mt-6 text-sm leading-relaxed text-white/50">
              {c("footer.description")}
            </p>
          </div>

          {columns.map((col, i) => (
            <div key={col.title} data-reveal style={{ "--d": `${(i + 1) * 100}ms` }}>
              <p className="mb-6 font-serif text-[11px] font-semibold uppercase tracking-[0.25em] text-white/40">{col.title}</p>
              <ul className="flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.label + l.url}>
                    <a
                      href={l.url}
                      target={l.new_tab ? "_blank" : undefined}
                      rel={l.new_tab ? "noopener noreferrer" : undefined}
                      className="inline-block font-serif transition duration-300 nav-link text-white/70 hover:translate-x-1 hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div data-reveal style={{ "--d": "300ms" }}>
            <p className="mb-6 font-serif text-[11px] font-semibold uppercase tracking-[0.25em] text-white/40">Reach us</p>
            <ul className="flex flex-col gap-3 text-sm text-white/60">
              <li><a className="hover:text-white" href={c("contact.map_url")} target="_blank" rel="noopener noreferrer"><i className="mr-3 bi bi-geo-alt opacity-60" />{c("contact.address")}</a></li>
              <li><a className="hover:text-white" href={`mailto:${c("contact.email")}`}><i className="mr-3 bi bi-envelope opacity-60" />{c("contact.email")}</a></li>
              <li><a className="hover:text-white" href={telHref(c("contact.phone"))}><i className="mr-3 bi bi-telephone opacity-60" />{c("contact.phone")}</a></li>
              <li><a className="hover:text-white" href={c("contact.facebook")} target="_blank" rel="noopener noreferrer"><i className="mr-3 bi bi-facebook opacity-60" />Facebook</a></li>
            </ul>
            <Link href="/contact" className="mt-6 pill-btn border-white/25 text-white/90 hover:border-white/60 hover:bg-white/10">
              Get in touch
            </Link>
          </div>
        </div>

        <p aria-hidden="true" className="mt-16 font-samarkan uppercase text-[clamp(3rem,12vw,10rem)] leading-none tracking-[.02em] text-white/[.06] select-none whitespace-nowrap overflow-hidden">
          B.Sc. CSIT
        </p>
        <div className="flex flex-col items-center justify-between gap-3 py-6 text-xs border-t border-white/10 text-white/30 md:flex-row">
          <span>© {new Date().getFullYear()} MMC - B.Sc. CSIT Association. All rights reserved.</span>
          <a href="/plain" className="nav-link hover:text-white">Don&apos;t like CSS? View the plain version</a>
          <span className=" border border-white/10 px-4 py-1 font-serif text-[10px] uppercase tracking-[0.3em]">
            Developed at CSRD
          </span>
        </div>
      </div>
    </footer>
  );
}
