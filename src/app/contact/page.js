import { PageHeader } from "../components/ui";
import ContactForm from "./form";
import { getContent } from "@/lib/api";
import { rich, telHref } from "@/lib/rich";

export default async function Page() {
  const content = await getContent();
  const email = content("contact.inbox_email");
  const channels = [
    { icon: "bi-geo-alt", label: "Address", value: content("contact.address"), href: content("contact.map_url"), cta: "View directions" },
    { icon: "bi-telephone", label: "Phone", value: content("contact.phone"), href: telHref(content("contact.phone")) },
    { icon: "bi-envelope", label: "Email", value: email, href: `mailto:${email}` },
    { icon: "bi-facebook", label: "Facebook", value: "Facebook page", href: content("contact.facebook") },
  ];
  return (
    <>
      <PageHeader title={<>Get in <em className="text-leaf">touch</em></>} crumb="Contact">
        {rich(content("contact.intro"))}
      </PageHeader>

      <section className="grid gap-10 py-20 container-x md:py-28 lg:grid-cols-2">
        <ul className="border-t border-ink/15">
          {channels.map((c, i) => (
            <li key={c.label} data-reveal style={{ "--d": `${i * 80}ms` }} className="border-b border-ink/15">
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center gap-6 py-6 group"
              >
                <span className="flex items-center justify-center w-12 h-12 text-lg transition border shrink-0 border-ink/20 group-hover:bg-ink group-hover:text-white">
                  <i className={`bi ${c.icon}`} />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block eyebrow">{c.label}</span>
                  <span className="block mt-1 font-serif text-xl break-words md:text-2xl">{c.value}</span>
                  {c.cta && <span className="block mt-1 text-sm text-leaf">{c.cta}</span>}
                </span>
                <i className="text-xl transition bi bi-arrow-up-right text-ink/30 group-hover:text-ink group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </li>
          ))}
        </ul>
        <ContactForm />
      </section>
    </>
  );
}
