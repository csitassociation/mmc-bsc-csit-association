"use client";
/* eslint-disable @next/next/no-img-element -- CMS uploads are already resized server-side */

// Feed: posts from the people you follow. People: find someone to follow.
import { useEffect, useState } from "react";
import { mediaUrl } from "@/lib/api";
import { formatDate } from "@/lib/rich";
import { Empty, Loading, api, card, input, positionName, useRun } from "./kit";

const Verified = () => <i className="ml-1 text-sm bi bi-patch-check-fill text-sky-500" title="Verified: President" aria-label="Verified: President" />;

function Avatar({ src, name, size = "w-10 h-10", text = "text-base" }) {
  return (
    <span className={`${size} shrink-0 overflow-hidden round bg-paper grid place-items-center`}>
      {src ? <img src={mediaUrl(src)} alt="" className="object-cover w-full h-full round" /> : <span className={`font-serif ${text} text-ink/40`}>{(name || "?")[0].toUpperCase()}</span>}
    </span>
  );
}

// ------------------------------------------------------------------ feed

export function Feed() {
  const [posts, setPosts] = useState(null);
  const [error, setError] = useState(null);
  // ponytail: one page of 50 posts; add "load more" with ?before= when feeds get longer.
  useEffect(() => { api("/api/feed?limit=50").then(setPosts, (e) => setError(e.message)); }, []);

  if (error) return <p className="text-sm text-red-800">Could not load your feed: {error}</p>;
  if (!posts) return <Loading />;
  if (posts.length === 0) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <Empty icon="bi-people">
          <p className="text-base text-ink/70">Your feed is empty.</p>
          <p className="mt-1">Follow people to see their posts here.</p>
        </Empty>
        <p className="text-sm font-medium">Suggested for you</p>
        <PeopleList limit={6} />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {posts.map((p) => (
        <article key={p.id} className={`${card} overflow-hidden`}>
          <a href={`/people/${p.author_username}`} className="flex items-center gap-3 px-4 py-3 group">
            <Avatar src={p.author_avatar} name={p.author} />
            <span className="min-w-0">
              <span className="block font-medium leading-tight group-hover:text-leaf">{p.author}{p.author_verified && <Verified />}</span>
              <span className="block text-xs text-ink/50">{formatDate(p.published_at)} · {Math.max(1, Math.round(p.word_count / 200))} min read</span>
            </span>
          </a>
          <a href={`/blog/${p.slug}`} className="block group">
            {p.cover && (
              <div className="overflow-hidden aspect-[16/9] bg-ink/5">
                <img src={mediaUrl(p.cover)} alt="" loading="lazy" className="object-cover w-full h-full transition duration-700 group-hover:scale-[1.02]" />
              </div>
            )}
            <div className="px-4 py-4">
              <h2 className="font-serif text-2xl leading-tight group-hover:text-leaf">{p.title}</h2>
              {p.excerpt && <p className="mt-2 text-sm leading-relaxed text-ink/65">{p.excerpt}</p>}
              <p className="flex items-center justify-between mt-4 text-xs text-ink/45">
                <span>{p.tags.map((t) => `#${t}`).join("  ")}</span>
                <span className="text-leaf">Read <i className="bi bi-arrow-right" /></span>
              </p>
            </div>
          </a>
        </article>
      ))}
      <p className="pb-4 text-xs text-center text-ink/40">You&apos;re all caught up.</p>
    </div>
  );
}

// ------------------------------------------------------------------ people

export function People() {
  return (
    <div className="max-w-5xl mx-auto">
      <PeopleList search />
    </div>
  );
}

function PeopleList({ limit, search = false }) {
  const [people, setPeople] = useState(null);
  const [query, setQuery] = useState("");
  const run = useRun();
  useEffect(() => { api("/api/people").then(setPeople); }, []);
  if (!people) return <Loading />;

  const toggle = (person) =>
    run(async () => {
      const r = await api(`/api/people/${person.username}/follow`, { method: person.following ? "DELETE" : "POST" });
      setPeople((list) => list.map((x) => (x.username === person.username ? { ...x, following: r.following, followers: r.followers } : x)));
    }, person.following ? `Unfollowed ${person.full_name || person.username}.` : `Following ${person.full_name || person.username}.`);

  const q = query.trim().toLowerCase();
  const shown = people
    .filter((x) => !q || `${x.full_name} ${x.username} ${x.batch}`.toLowerCase().includes(q))
    .filter((x) => !limit || !x.following)
    .slice(0, limit || undefined);

  return (
    <div className="space-y-4">
      {search && <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, username or batch…" className={input} />}
      {shown.length === 0 && <p className="py-8 text-sm text-center text-ink/50">{q ? `Nobody matches “${query}”.` : "No one to suggest yet."}</p>}
      <div className={`grid gap-4 ${limit ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
        {shown.map((x) => (
          <div key={x.username} className={`${card} flex flex-col p-4`}>
            <a href={`/people/${x.username}`} className="flex items-center gap-3 group">
              <Avatar src={x.avatar} name={x.full_name || x.username} size="w-12 h-12" text="text-xl" />
              <span className="min-w-0">
                <span className="block font-medium leading-tight truncate group-hover:text-leaf">{x.full_name || x.username}{x.position === "president" && <Verified />}</span>
                <span className="block text-xs truncate text-ink/50">@{x.username} · {positionName(x)}{x.batch && ` · ${x.batch}`}</span>
              </span>
            </a>
            {x.bio && <p className="mt-3 text-sm leading-snug text-ink/65 line-clamp-2">{x.bio}</p>}
            <div className="flex items-center justify-between gap-3 pt-4 mt-auto">
              <span className="text-xs text-ink/50">{x.posts} posts · {x.followers} followers</span>
              <button
                type="button"
                onClick={() => toggle(x)}
                aria-pressed={x.following}
                className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition ${x.following ? "border border-leaf text-leaf hover:bg-leaf/10" : "bg-leaf text-white hover:bg-ink"}`}
              >
                {x.following ? "Following" : "Follow"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
