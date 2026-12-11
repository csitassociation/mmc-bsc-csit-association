"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../../assets/logo.png";

export default function Header({ links }) {
  const menuItems = links.map((l) => ({ name: l.label, link: l.url, external: l.new_tab }));
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        scrolled || open ? "border-b border-ink/10 bg-paper/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="flex items-center justify-between py-4 container-x">
        <Link href="/" className="flex items-center gap-3 group">
          <Image src={Logo} alt="MMC - B.Sc. CSIT Association logo" placeholder="blur" className="w-auto transition-transform duration-500 h-11 group-hover:rotate-[-6deg]" priority />
          <span className="leading-tight">
            <span className="block font-serif text-lg font-semibold tracking-tight md:text-xl">
              MMC · B.Sc. CSIT
            </span>
            <span className="block text-[10px] uppercase tracking-[0.3em] text-ink/50">Association</span>
          </span>
        </Link>

        <div className="items-center hidden gap-8 lg:flex">
          {menuItems.map((item) => (
            <Link
              key={item.name + item.link}
              href={item.link}
              target={item.external ? "_blank" : undefined}
              aria-current={pathname === item.link || (item.link !== "/" && pathname.startsWith(item.link + "/")) ? "page" : undefined}
              className="text-sm nav-link text-ink/80 hover:text-ink"
            >
              {item.name}
              {item.external && <i className="ml-1 text-[10px] bi bi-arrow-up-right" />}
            </Link>
          ))}
          <Link href="/clubs/apply" className="text-sm join-btn">Join a club</Link>
        </div>

        <button
          type="button"
          className="text-3xl lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <i className={open ? "bi bi-x" : "bi bi-list"} />
        </button>
      </nav>

      <div
        className={`grid overflow-hidden transition-all duration-500 lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <ul className="min-h-0 container-x">
          {menuItems.map((item, i) => (
            <li key={item.name + item.link} className="border-t border-ink/10">
              <Link
                href={item.link}
                target={item.external ? "_blank" : undefined}
                className="flex items-center justify-between py-4 font-serif text-2xl"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {item.name}
                <i className={`text-base bi ${item.external ? "bi-arrow-up-right" : "bi-arrow-right"}`} />
              </Link>
            </li>
          ))}
          <li className="py-6 border-t border-ink/10">
            <Link href="/clubs/apply" className="join-btn">Join a club</Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
