"use client";

// Stats row + Follow/Share buttons. Follow needs a portal sign-in (the token the admin stores).
import { useEffect, useState } from "react";
import { API_URL } from "@/lib/api";

const TOKEN = "csit-admin-token";

export default function ProfileActions({ username, posts, followers: initialFollowers, following }) {
  const [followers, setFollowers] = useState(initialFollowers);
  const [state, setState] = useState({ signedIn: false, following: false, self: false });
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN);
    if (!token) return;
    fetch(`${API_URL}/api/people/${encodeURIComponent(username)}/follow`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : null))
      .then((s) => s && setState({ signedIn: true, ...s }))
      .catch(() => {});
  }, [username]);

  const toggle = async () => {
    setBusy(true);
    try {
      const r = await fetch(`${API_URL}/api/people/${encodeURIComponent(username)}/follow`, {
        method: state.following ? "DELETE" : "POST",
        headers: { Authorization: `Bearer ${localStorage.getItem(TOKEN)}` },
      });
      if (r.ok) {
        const s = await r.json();
        setFollowers(s.followers);
        setState((st) => ({ ...st, following: s.following }));
      }
    } finally {
      setBusy(false);
    }
  };

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) return navigator.share({ url }).catch(() => {});
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const stats = [
    [posts, "Posts"],
    [followers, "Followers"],
    [following, "Following"],
  ];
  const base = "flex-1 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] transition disabled:opacity-50";

  return (
    <>
      <dl className="grid grid-cols-3 mt-8">
        {stats.map(([n, name]) => (
          <div key={name} className="text-center">
            <dd className="text-4xl font-light text-ink/80">{n}</dd>
            <dt className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-ink/50">{name}</dt>
          </div>
        ))}
      </dl>
      <div className="flex gap-4 mt-8">
        {state.self ? (
          <a href="/login#account" className={`${base} text-center text-white bg-leaf hover:bg-ink`}>Edit profile</a>
        ) : state.signedIn ? (
          <button type="button" onClick={toggle} disabled={busy} aria-pressed={state.following} className={`${base} ${state.following ? "border border-leaf text-leaf bg-white hover:bg-leaf/10" : "text-white bg-leaf hover:bg-ink"}`}>
            {state.following ? "Following" : "Follow"}
          </button>
        ) : (
          <a href="/login" title="Sign in to the portal to follow" className={`${base} text-center text-white bg-leaf hover:bg-ink`}>Follow</a>
        )}
        <button type="button" onClick={share} className={`${base} text-white bg-ink/60 hover:bg-ink`}>{copied ? "Link copied" : "Share"}</button>
      </div>
    </>
  );
}

/** The "<" on the cover: back to where you came from, or the home page. */
export function BackButton() {
  const back = () => (window.history.length > 1 && document.referrer.startsWith(window.location.origin) ? window.history.back() : (window.location.href = "/"));
  return (
    <button type="button" onClick={back} aria-label="Back" className="absolute z-10 text-4xl text-white top-5 left-4 drop-shadow hover:-translate-x-0.5 transition">
      <i className="bi bi-chevron-left" />
    </button>
  );
}
