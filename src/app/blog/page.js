/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { PageHeader } from "../components/ui";
import { getContent, getPosts, mediaUrl } from "@/lib/api";
import { formatDate, rich } from "@/lib/rich";

export const metadata = { title: "Blog - MMC - B.Sc. CSIT Association" };

const minutes = (p) => `${Math.max(1, Math.round(p.word_count / 200))} min read`;

export default async function Page({ searchParams }) {
  const tag = typeof searchParams?.tag === "string" ? searchParams.tag.toLowerCase() : null;
  const [c, all] = await Promise.all([getContent(), getPosts()]);
  const posts = tag ? all.filter((p) => p.tags.includes(tag)) : all;
  const tags = [...new Set(all.flatMap((p) => p.tags))].sort();
  const featured = !tag && (posts.find((p) => p.featured) ?? null);
  const rest = featured ? posts.filter((p) => p.id !== featured.id) : posts;

  return (
    <>
      <PageHeader title="Blog">{rich(c("blog.intro"))}</PageHeader>
      <section className="py-16 container-x md:py-24">
        {tags.length > 0 && (
          <nav aria-label="Filter by tag" className="flex flex-wrap gap-2 mb-12">
            <Link href="/blog" className={`px-4 py-1.5 text-sm border transition ${!tag ? "bg-ink text-white border-ink" : "border-ink/20 hover:border-ink"}`}>All</Link>
            {tags.map((t) => (
              <Link key={t} href={`/blog?tag=${encodeURIComponent(t)}`} className={`px-4 py-1.5 text-sm border transition ${t === tag ? "bg-ink text-white border-ink" : "border-ink/20 hover:border-ink"}`}>
                #{t}
              </Link>
            ))}
          </nav>
        )}

        {posts.length === 0 && (
          <p className="font-serif text-2xl italic text-ink/50">{tag ? `No posts tagged #${tag} yet.` : "No posts yet. Check back soon."}</p>
        )}

        {featured && (
          <Link href={`/blog/${featured.slug}`} data-reveal className="grid mb-16 overflow-hidden transition duration-500 border group lg:grid-cols-[1.4fr_1fr] border-ink/10 bg-white/50 hover:border-ink/25 hover:shadow-2xl hover:shadow-ink/10">
            <div className="overflow-hidden aspect-[16/10] lg:aspect-auto bg-ink/5 blueprint">
              {featured.cover && <img src={mediaUrl(featured.cover)} alt="" className="object-cover w-full h-full transition duration-700 group-hover:scale-105" />}
            </div>
            <div className="flex flex-col p-8 md:p-12">
              <span className="text-xs uppercase tracking-[0.25em] text-leaf"><i className="mr-2 bi bi-star-fill" />Featured</span>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{featured.title}</h2>
              {featured.excerpt && <p className="mt-5 text-lg leading-relaxed text-ink/65">{featured.excerpt}</p>}
              <span className="pt-8 mt-auto text-xs text-ink/55">
                {[formatDate(featured.published_at), featured.author, minutes(featured)].filter(Boolean).join(" · ")}
              </span>
            </div>
          </Link>
        )}

        {rest.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Link
                key={p.id}
                href={`/blog/${p.slug}`}
                data-reveal
                style={{ "--d": `${(i % 3) * 100}ms` }}
                className="flex flex-col overflow-hidden transition duration-500 border group border-ink/10 bg-white/50 hover:-translate-y-2 hover:border-ink/25 hover:shadow-2xl hover:shadow-ink/10"
              >
                <div className="overflow-hidden aspect-[16/10] bg-ink/5 blueprint">
                  {p.cover && <img src={mediaUrl(p.cover)} alt="" loading="lazy" className="object-cover w-full h-full transition duration-700 group-hover:scale-105" />}
                </div>
                <div className="flex flex-col flex-1 p-7">
                  <span className="text-xs font-pixel text-leaf">{formatDate(p.published_at)} · {minutes(p)}</span>
                  <h2 className="mt-2 font-serif text-3xl leading-tight">{p.title}</h2>
                  {p.excerpt && <p className="mt-3 leading-relaxed text-ink/65">{p.excerpt}</p>}
                  {p.tags.length > 0 && <p className="mt-4 text-xs text-ink/45">{p.tags.map((t) => `#${t}`).join("  ")}</p>}
                  <span className="mt-auto pt-6 text-xs uppercase tracking-[0.2em] text-ink/60">
                    {p.author ? `By ${p.author}` : "Read"} <i className="inline-block ml-1 transition-transform bi bi-arrow-right group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
