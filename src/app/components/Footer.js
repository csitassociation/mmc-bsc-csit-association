import Image from "next/image";
import Link from "next/link";
import Logo from "../../assets/logo.png";
import { Ridge } from "./art";

const columns = [
  {
    title: "Explore",
    links: [
      { name: "Organization", href: "/organization" },
      { name: "Clubs", href: "/clubs" },
      { name: "Admission", href: "/admission" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "CSRD", href: "https://csrd.csitassociation.org/", external: true },
      { name: "T-shirt Application", href: "/tshirt-application" },
      { name: "Internship Survey 2023", href: "/internship-survey-2023.pdf", download: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden text-white/90 bg-gradient-to-b from-ink to-black shimmer">
      <Ridge className="w-full h-24 mt-10 text-white/25 md:h-32" />
      <div className="pt-10 container-x md:pt-14">
        <div className="grid gap-12 md:grid-cols-[1.4fr_.8fr_.8fr_1fr]">
          <div>
            <Image src={Logo} alt="" className="w-auto h-16 mb-6" />
            <p className="font-serif text-3xl leading-tight tracking-tight md:text-4xl">MMC - B.Sc. CSIT Association</p>
            <p className="mt-2 font-serif text-sm italic tracking-wider text-white/50">Mechi Multiple Campus · Est. 2021</p>
            <p className="max-w-sm mt-6 text-sm leading-relaxed text-white/50">
              Independent Student Governing Body of B.Sc. CSIT at Mechi Multiple Campus, Bhadrapur, Jhapa.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-6 font-serif text-[11px] font-semibold uppercase tracking-[0.25em] text-white/40">{col.title}</p>
              <ul className="flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.name}>
                    <a
                      href={l.href}
                      target={l.external ? "_blank" : undefined}
                      rel={l.external ? "noopener noreferrer" : undefined}
                      download={l.download || undefined}
                      className="inline-block font-serif transition duration-300 nav-link text-white/70 hover:translate-x-1 hover:text-white"
                    >
                      {l.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="mb-6 font-serif text-[11px] font-semibold uppercase tracking-[0.25em] text-white/40">Reach us</p>
            <ul className="flex flex-col gap-3 text-sm text-white/60">
              <li><i className="mr-3 bi bi-geo-alt opacity-60" />Mechi Multiple Campus, Jhapa 57200</li>
              <li><a className="hover:text-white" href="mailto:mail@csitassociation.org"><i className="mr-3 bi bi-envelope opacity-60" />mail@csitassociation.org</a></li>
              <li><a className="hover:text-white" href="tel:+9779841192708"><i className="mr-3 bi bi-telephone opacity-60" />+977 984-1192708</a></li>
              <li><a className="hover:text-white" href="https://www.facebook.com/mmcbsccsitassociation" target="_blank" rel="noopener noreferrer"><i className="mr-3 bi bi-facebook opacity-60" />Facebook</a></li>
            </ul>
            <Link href="/contact" className="mt-6 pill-btn border-white/25 text-white/90 hover:border-white/60 hover:bg-white/10">
              Get in touch
            </Link>
          </div>
        </div>

        <p aria-hidden="true" className="mt-16 font-serif text-[16vw] leading-[.85] tracking-tight text-white/[.05] select-none whitespace-nowrap md:text-[11vw]">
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
