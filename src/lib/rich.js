/* eslint-disable @next/next/no-img-element -- CMS uploads are already resized server-side */
import { API_URL } from "./api";

// Only web, mail, phone and site-relative targets render as links (no javascript: URLs).
const safeUrl = (url) => (/^(https?:\/\/|mailto:|tel:|\/|#)/.test(url) ? url : null);
const isExternal = (url) => /^https?:\/\//.test(url);
// Images uploaded through the CMS are stored as /media/...; they live on the API host.
const src = (url) => (url.startsWith("/media/") ? `${API_URL}${url}` : safeUrl(url));

// Tiny markup for CMS text: **bold**, *green italic*, _italic_, `code`, [text](url), \n = line break.
export function rich(text, accent = "text-leaf") {
  return text.split("\n").flatMap((line, i) => [
    i > 0 && <br key={`br${i}`} />,
    ...line.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|\*[^*]+\*|_[^_]+_|`[^`]+`)/).map((part, j) => {
      const key = `${i}-${j}`;
      const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (link) {
        const href = safeUrl(link[2]);
        if (!href) return link[1];
        const ext = isExternal(href);
        return <a key={key} href={href} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined} className="underline decoration-leaf/40 underline-offset-4 hover:text-leaf">{link[1]}</a>;
      }
      if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={key} className="font-semibold text-ink">{part.slice(2, -2)}</strong>;
      if (/^`[^`]+`$/.test(part)) return <code key={key} className="px-1.5 py-0.5 text-[0.9em] bg-ink/5 border border-ink/10">{part.slice(1, -1)}</code>;
      if (/^\*[^*]+\*$/.test(part)) return <em key={key} className={accent}>{part.slice(1, -1)}</em>;
      if (/^_[^_]+_$/.test(part)) return <em key={key}>{part.slice(1, -1)}</em>;
      return part;
    }),
  ]);
}

/** Blank-line separated paragraphs. */
export const paragraphs = (text) => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

const youtubeId = (url) => url.match(/^https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{11})/)?.[1];

/**
 * Long-form text (blog posts). Blocks are separated by a blank line:
 * "## Heading", "### Subheading", "- item" / "1. item" lines, "> quote" lines, "---", "```code```",
 * "![caption](image url)", a YouTube link on its own, or a paragraph.
 */
export function Prose({ text }) {
  // Fenced code first, so blank lines inside code don't split it.
  const blocks = text.split(/(```[\s\S]*?```)/).flatMap((chunk) => (chunk.startsWith("```") ? [chunk] : paragraphs(chunk)));
  return blocks.map((block, i) => {
    if (block.startsWith("```")) {
      return <pre key={i} className="p-5 overflow-x-auto font-mono text-sm leading-relaxed text-white bg-ink"><code>{block.replace(/^```\w*\n?|```$/g, "")}</code></pre>;
    }
    const lns = block.split("\n");
    const img = block.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
    if (img && src(img[2])) {
      return (
        <figure key={i} className="my-10">
          <img src={src(img[2])} alt={img[1]} loading="lazy" className="w-full border border-ink/10" />
          {img[1] && <figcaption className="mt-3 text-sm text-center text-ink/55">{img[1]}</figcaption>}
        </figure>
      );
    }
    const yt = youtubeId(block);
    if (yt && !/\s/.test(block)) {
      return (
        <div key={i} className="my-10 border aspect-video border-ink/10">
          <iframe src={`https://www.youtube-nocookie.com/embed/${yt}`} title="YouTube video" allow="encrypted-media; picture-in-picture" allowFullScreen loading="lazy" className="w-full h-full" />
        </div>
      );
    }
    if (/^-{3,}$/.test(block)) return <hr key={i} className="my-12 border-ink/15" />;
    if (block.startsWith("### ")) return <h3 key={i} className="pt-4 font-serif text-2xl tracking-tight">{rich(block.slice(4))}</h3>;
    if (block.startsWith("## ")) return <h2 key={i} className="pt-8 font-serif text-3xl tracking-tight md:text-4xl">{rich(block.slice(3))}</h2>;
    if (lns.every((l) => l.startsWith("- "))) {
      return <ul key={i} className="pl-6 space-y-2 list-disc marker:text-leaf">{lns.map((l, j) => <li key={j}>{rich(l.slice(2))}</li>)}</ul>;
    }
    if (lns.every((l) => /^\d+\.\s/.test(l))) {
      return <ol key={i} className="pl-6 space-y-2 list-decimal marker:text-leaf">{lns.map((l, j) => <li key={j}>{rich(l.replace(/^\d+\.\s/, ""))}</li>)}</ol>;
    }
    if (lns.every((l) => l.startsWith(">"))) {
      return <blockquote key={i} className="pl-6 font-serif text-2xl italic border-l-2 border-leaf">{rich(lns.map((l) => l.replace(/^>\s?/, "")).join("\n"))}</blockquote>;
    }
    return <p key={i}>{rich(block)}</p>;
  });
}

/** Words and minutes to read (about 200 words a minute). */
export function readingStats(text = "") {
  const words = (text.match(/[\p{L}\p{N}'’-]+/gu) || []).length;
  return { words, minutes: Math.max(1, Math.round(words / 200)) };
}

/** One item per line, optionally "a | b". */
export const lines = (text) =>
  text.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => l.split("|").map((s) => s.trim()));

export const telHref = (phone) => `tel:${phone.replace(/[^+\d]/g, "")}`;

export const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "";
