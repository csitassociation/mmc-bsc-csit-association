/* eslint-disable @next/next/no-img-element -- CMS uploads are already resized server-side */
import { notFound } from "next/navigation";
import Link from "next/link";
import { getPerson, mediaUrl } from "@/lib/api";
import { formatDate } from "@/lib/rich";
import ProfileActions, { BackButton } from "./actions";

const POSITION = {
  president: "President",
  vice_president: "Vice President",
  secretary: "Secretary",
  treasurer: "Treasurer",
  executive_member: "Executive Member",
  general_member: "Member",
};

export async function generateMetadata({ params }) {
  const p = await getPerson(params.username);
  return {
    title: `${p ? p.full_name || p.username : "Profile"} - MMC - B.Sc. CSIT Association`,
    description: p?.bio || undefined,
    openGraph: p?.avatar ? { images: [mediaUrl(p.avatar)] } : undefined,
  };
}

const minutes = (post) => `${Math.max(1, Math.round(post.word_count / 200))} min read`;

// Phones: the stacked card from the mockup (curved cover, centred avatar, square post tiles).
// Desktop (lg+): full-width banner, a sticky profile column on the left, post cards on the right.
export default async function Page({ params }) {
  const p = await getPerson(params.username);
  if (!p) notFound();

  const name = p.full_name || p.username;
  const role = p.kind === "teacher" ? "Teacher" : p.kind === "system" ? "Association" : POSITION[p.position] ?? "Member";
  const details = [
    [null, role],
    p.batch && ["bi-mortarboard", `Batch ${p.batch}`],
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-white lg:bg-paper">
      {/* ---- cover */}
      <div className="relative h-56 overflow-hidden md:h-72 lg:h-80 bg-ink">
        {p.cover ? <img src={mediaUrl(p.cover)} alt="" className="object-cover w-full h-full" /> : <div className="absolute inset-0 opacity-40 blueprint" />}
        <div className="absolute inset-0 hidden lg:block bg-gradient-to-t from-ink/50 via-transparent to-ink/30" />
        <BackButton />
        <Link href="/" className="absolute hidden px-4 py-2 font-serif text-sm tracking-wide text-white border top-6 right-8 lg:block border-white/40 hover:bg-white hover:text-ink transition">
          MMC - B.Sc. CSIT Association
        </Link>
        <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true" className="absolute bottom-0 left-0 w-full h-16 md:h-20 lg:hidden">
          <path d="M0 20 L0 14 Q50 -6 100 14 L100 20 Z" fill="white" />
        </svg>
      </div>

      <div className="lg:grid lg:grid-cols-[22rem_1fr] lg:gap-10 lg:px-10 xl:px-16 max-w-7xl mx-auto">
        {/* ---- profile column */}
        <aside className="px-6 pb-10 text-center -mt-24 md:-mt-28 lg:mt-0 lg:px-0 lg:text-left">
          <div className="lg:sticky lg:top-6 lg:-mt-28 lg:p-8 lg:bg-white lg:shadow-xl lg:shadow-ink/5">
            <div className="relative w-40 h-40 mx-auto overflow-hidden border-[6px] border-white shadow-lg round md:w-48 md:h-48 lg:w-40 lg:h-40 lg:mx-0 lg:-mt-24 bg-paper">
              {p.avatar ? (
                <img src={mediaUrl(p.avatar)} alt={name} className="object-cover w-full h-full round" />
              ) : (
                <span className="grid w-full h-full font-serif text-6xl place-items-center text-ink/40">{name[0].toUpperCase()}</span>
              )}
            </div>
            <h1 className="mt-5 font-serif text-4xl tracking-tight">
              {name}
              {p.position === "president" && <i className="ml-2 text-[0.7em] align-middle bi bi-patch-check-fill text-sky-500" title="Verified: President" aria-label="Verified: President" />}
            </h1>
            <p className="mt-1 font-mono text-sm text-ink/45">@{p.username}</p>
            <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 mt-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ink/55 lg:justify-start">
              {details.map(([icon, text], i) => (
                <li key={text} className={`flex items-center gap-1.5 ${i === 0 ? "text-leaf font-semibold" : ""}`}>
                  {i > 0 && <span aria-hidden="true" className="mr-1.5 text-ink/25">•</span>}
                  {icon && <i className={`bi ${icon} text-xs`} />}
                  {text}
                </li>
              ))}
            </ul>
            {p.bio && <p className="max-w-lg mx-auto mt-4 leading-relaxed text-ink/75 lg:mx-0">{p.bio}</p>}

            <ProfileActions username={p.username} posts={p.posts.length} followers={p.followers} following={p.following} />
          </div>
        </aside>

        {/* ---- posts */}
        <main className="px-6 pb-16 lg:px-0 lg:pt-10">
          <h2 className="flex items-center gap-3 mb-5 text-sm font-semibold text-ink/70 lg:mb-8 lg:text-base">
            <i className="text-2xl bi bi-image text-ink/50" /> Recent Posts
            {p.posts.length > 0 && <span className="hidden font-normal lg:inline text-ink/40">· {p.posts.length}</span>}
          </h2>

          {p.posts.length === 0 ? (
            <p className="py-10 text-sm text-center lg:py-24 lg:bg-white text-ink/45">No posts yet.</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-2 lg:gap-6 2xl:grid-cols-3">
              {p.posts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="relative block overflow-hidden transition duration-500 group aspect-square lg:aspect-auto lg:flex lg:flex-col bg-ink lg:bg-white lg:hover:-translate-y-1 lg:hover:shadow-2xl lg:hover:shadow-ink/10">
                  <div className="absolute inset-0 overflow-hidden lg:relative lg:aspect-[16/10] lg:bg-ink">
                    {post.cover ? (
                      <img src={mediaUrl(post.cover)} alt="" loading="lazy" className="object-cover w-full h-full transition duration-700 group-hover:scale-105" />
                    ) : (
                      <div className="absolute inset-0 opacity-40 blueprint" />
                    )}
                  </div>
                  {/* phones: title over the image */}
                  <span className="absolute inset-x-0 bottom-0 p-3 text-sm font-medium leading-snug text-left text-white lg:hidden bg-gradient-to-t from-black/75 to-transparent">
                    {post.title}
                  </span>
                  {/* desktop: text below the image */}
                  <div className="flex-col flex-1 hidden p-6 lg:flex">
                    <span className="text-xs font-pixel text-leaf">{formatDate(post.published_at)} · {minutes(post)}</span>
                    <h3 className="mt-2 font-serif text-2xl leading-tight">{post.title}</h3>
                    {post.excerpt && <p className="mt-2 text-sm leading-relaxed line-clamp-3 text-ink/60">{post.excerpt}</p>}
                    {post.tags.length > 0 && <p className="pt-4 mt-auto text-xs text-ink/40">{post.tags.map((t) => `#${t}`).join("  ")}</p>}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
