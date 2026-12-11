// Read side of the CMS. Every call falls back to built-in data, so the site
// still renders (with default content) when the API is down or not deployed yet.
import { contentDefaults } from "@/data/content";
import { fallbackTenures } from "@/data/committee";
import { defaultLinks } from "@/data/links";

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");
export const mediaUrl = (path) => (path ? `${API_URL}/media/${path}` : null);

const REVALIDATE = 30; // seconds until CMS edits show up on cached pages

async function get(path, fallback) {
  try {
    const res = await fetch(`${API_URL}${path}`, { next: { revalidate: REVALIDATE } });
    if (!res.ok) throw new Error(`${res.status} ${path}`);
    return await res.json();
  } catch {
    return fallback;
  }
}

/** Returns c(key): the CMS value, or the default from src/data/content.js. */
export async function getContent() {
  const overrides = await get("/api/content", {});
  return (key) => overrides[key] ?? contentDefaults[key] ?? "";
}

/** Tenures newest first; current one first. Members get an `image` usable by next/image. */
export async function getTenures() {
  const tenures = await get("/api/tenures", null);
  if (!tenures) return fallbackTenures;
  return tenures.map((t) => ({
    ...t,
    members: t.members.map((m) => ({ ...m, image: mediaUrl(m.photo) })),
  }));
}

export async function getCommittee() {
  const tenures = await getTenures();
  const current = tenures.find((t) => t.is_current) ?? tenures[0];
  const members = current?.members ?? [];
  return {
    tenures,
    current,
    leaders: members.filter((m) => m.is_leader),
    executives: members.filter((m) => !m.is_leader),
  };
}

export const getEvents = () => get("/api/events", []);
export const getEvent = (slug) => get(`/api/events/${encodeURIComponent(slug)}`, null);
export const getGalleryYears = () => get("/api/gallery/years", []);
export const getGallery = (year) => get(`/api/gallery${year ? `?year=${year}` : ""}`, []);

/** { header: [...], footer_explore: [...], ... }; a slot with no CMS links uses the built-in ones. */
export async function getLinks() {
  const links = await get("/api/links", []);
  return Object.fromEntries(
    Object.entries(defaultLinks).map(([slot, fallback]) => {
      const mine = links.filter((l) => l.location === slot);
      return [slot, mine.length ? mine : fallback];
    })
  );
}

export const getPosts = (tag) => get(`/api/posts${tag ? `?tag=${encodeURIComponent(tag)}` : ""}`, []);
export const getPost = (slug) => get(`/api/posts/${encodeURIComponent(slug)}`, null);
export const getNotices = () => get("/api/notices", []);

/** Public profile with live posts and follow counts, or null. */
export const getPerson = (username) => get(`/api/people/${encodeURIComponent(username)}`, null);
