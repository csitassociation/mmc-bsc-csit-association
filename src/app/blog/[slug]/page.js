/* eslint-disable @next/next/no-img-element */
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "../../components/ui";
import { getPost, getPosts, mediaUrl } from "@/lib/api";
import { Prose, formatDate, readingStats } from "@/lib/rich";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://csitassociation.org";

export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);
  return {
    title: `${post?.title ?? "Post"} - MMC - B.Sc. CSIT Association`,
    description: post?.excerpt || undefined,
    openGraph: post ? { type: "article", title: post.title, description: post.excerpt || undefined, images: post.cover ? [mediaUrl(post.cover)] : undefined } : undefined,
  };
}

export default async function Page({ params }) {
  const [post, all] = await Promise.all([getPost(params.slug), getPosts()]);
  if (!post) notFound();

  const i = all.findIndex((p) => p.slug === post.slug);
  const newer = i > 0 ? all[i - 1] : null;
  const older = i >= 0 && i < all.length - 1 ? all[i + 1] : null;
  const url = encodeURIComponent(`${SITE}/blog/${post.slug}`);
  const share = [
    ["Facebook", "bi-facebook", `https://www.facebook.com/sharer/sharer.php?u=${url}`],
    ["WhatsApp", "bi-whatsapp", `https://wa.me/?text=${encodeURIComponent(post.title)}%20${url}`],
    ["X", "bi-twitter-x", `https://twitter.com/intent/tweet?url=${url}&text=${encodeURIComponent(post.title)}`],
    ["LinkedIn", "bi-linkedin", `https://www.linkedin.com/sharing/share-offsite/?url=${url}`],
  ];

  return (
    <>
      <PageHeader title={post.title} crumb="Blog">
        {[formatDate(post.published_at), post.author && `By ${post.author}`, `${readingStats(post.body).minutes} min read`].filter(Boolean).join(" · ")}
      </PageHeader>
      <article className="py-16 container-x md:py-24">
        {post.cover && <img data-reveal src={mediaUrl(post.cover)} alt="" className="w-full max-h-[70vh] object-cover mb-16 border border-ink/10" />}
        <div data-reveal className="max-w-3xl mx-auto space-y-6 text-lg leading-relaxed text-ink/80">
          <Prose text={post.body} />
        </div>

        <div className="flex flex-wrap items-center justify-between max-w-3xl gap-6 pt-8 mx-auto mt-16 border-t border-ink/15">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <Link key={t} href={`/blog?tag=${encodeURIComponent(t)}`} className="px-3 py-1 text-sm border border-ink/20 hover:border-ink">#{t}</Link>
            ))}
          </div>
          <div className="flex items-center gap-3 text-sm text-ink/60">
            Share
            {share.map(([name, icon, href]) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${name}`} className="grid w-9 h-9 border place-items-center border-ink/20 hover:bg-ink hover:text-white">
                <i className={`bi ${icon}`} />
              </a>
            ))}
          </div>
        </div>

        {post.author_username && (
          <Link href={`/people/${post.author_username}`} className="flex items-center max-w-3xl gap-4 p-5 mx-auto mt-10 transition border group border-ink/10 hover:border-ink/30">
            <span className="w-14 h-14 overflow-hidden shrink-0 round bg-paper">
              {post.author_avatar ? (
                <img src={mediaUrl(post.author_avatar)} alt="" className="object-cover w-full h-full round" />
              ) : (
                <span className="grid w-full h-full font-serif text-2xl place-items-center text-ink/40">{(post.author || "?")[0].toUpperCase()}</span>
              )}
            </span>
            <span className="flex-1">
              <span className="block text-xs uppercase tracking-[0.2em] text-ink/50">Written by</span>
              <span className="block font-serif text-xl">
                {post.author}
                {post.author_verified && <i className="ml-2 text-[0.7em] align-middle bi bi-patch-check-fill text-sky-500" title="Verified: President" aria-label="Verified: President" />}
              </span>
            </span>
            <span className="text-sm text-leaf">View profile <i className="inline-block transition-transform bi bi-arrow-right group-hover:translate-x-1" /></span>
          </Link>
        )}

        {(newer || older) && (
          <nav aria-label="More posts" className="grid max-w-3xl gap-4 mx-auto mt-12 sm:grid-cols-2">
            {older ? (
              <Link href={`/blog/${older.slug}`} className="p-5 border border-ink/10 hover:border-ink/30">
                <span className="text-xs uppercase tracking-[0.2em] text-ink/50"><i className="bi bi-arrow-left" /> Older</span>
                <span className="block mt-2 font-serif text-xl leading-tight">{older.title}</span>
              </Link>
            ) : <span />}
            {newer && (
              <Link href={`/blog/${newer.slug}`} className="p-5 text-right border border-ink/10 hover:border-ink/30">
                <span className="text-xs uppercase tracking-[0.2em] text-ink/50">Newer <i className="bi bi-arrow-right" /></span>
                <span className="block mt-2 font-serif text-xl leading-tight">{newer.title}</span>
              </Link>
            )}
          </nav>
        )}

        <div className="max-w-3xl mx-auto">
          <Link href="/blog" className="mt-12 join-btn"><i className="bi bi-arrow-left" /> All posts</Link>
        </div>
      </article>
    </>
  );
}
