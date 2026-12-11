"use client";

// CMS for the FastAPI backend. A sidebar app; the section lives in the URL hash (#blog, #events…).
// The bearer token lives in localStorage; the API enforces auth on every write.
import { useEffect, useState } from "react";
import Image from "next/image";
import Logo from "../../assets/logo.png";
import { Badge, MeContext, RunProvider, TOKEN, api, btn, btnSolid, card, input, label, positionName, useCan, useMe } from "./kit";
import Blog from "./blog";
import { Events, Gallery } from "./media";
import Committee from "./committee";
import Navigation from "./links";
import SiteText from "./content";
import Users from "./users";
import Notices from "./notices";
import Account from "./account";
import { Feed, People } from "./feed";

/** Students and teachers: they start on the Feed, and get bottom tabs on phones. */
const isRegular = (user) => user.role === "student" || user.role === "teacher";
// Bottom tab icons: [normal, selected, label]. Sections not listed use their sidebar icon and name.
const TABS = {
  feed: ["bi-house-door", "bi-house-door-fill"],
  people: ["bi-compass", "bi-compass-fill"],
  blog: ["bi-pencil-square", "bi-pencil-square", "Write"],
  notices: ["bi-megaphone", "bi-megaphone-fill"],
  account: ["bi-person", "bi-person-fill", "Profile"],
};

const sections = [
  {
    group: null,
    items: [
      { id: "dashboard", name: "Dashboard", icon: "bi-grid-1x2", component: Dashboard, staffOnly: true },
      { id: "feed", name: "Feed", icon: "bi-house-door", component: Feed, hint: "Posts from the people you follow." },
      { id: "people", name: "People", icon: "bi-compass", component: People, hint: "Find students and teachers to follow." },
    ],
  },
  {
    group: "Publish",
    items: [
      { id: "blog", name: "Blog", icon: "bi-journal-richtext", component: Blog, perm: "blog.write", hint: "Write news and stories. Drafts stay private until published." },
      { id: "notices", name: "Notices", icon: "bi-megaphone", component: Notices, perm: "notices", hint: "Announcements on the public Notices page. Pinned notices stay on top." },
      { id: "events", name: "Events", icon: "bi-calendar-event", component: Events, perm: "media", hint: "Each event gets its own page with a photo album." },
      { id: "gallery", name: "Gallery", icon: "bi-images", component: Gallery, perm: "media", hint: "Every photo on the site, by year. Upload, caption or move photos between events." },
    ],
  },
  {
    group: "Organization",
    items: [
      { id: "committee", name: "Committee", icon: "bi-people", component: Committee, perm: "committee", hint: "Tenures and their members. The current tenure is shown on the site." },
      { id: "users", name: "Users", icon: "bi-person-badge", component: Users, perm: "users", hint: "Accounts for students and teachers. Committee positions decide what each person can do." },
    ],
  },
  {
    group: "Website",
    items: [
      { id: "navigation", name: "Navigation", icon: "bi-link-45deg", component: Navigation, perm: "site", hint: "Links in the header menu and the footer columns." },
      { id: "text", name: "Site text", icon: "bi-fonts", component: SiteText, perm: "site", hint: "Every heading and paragraph on the public pages." },
    ],
  },
];
sections.push({ group: "You", items: [{ id: "account", name: "Account", icon: "bi-person-circle", component: Account, hint: "Your profile and password." }] });

/** The sidebar, without the sections this user may not open. */
const visibleSections = (user) =>
  sections
    .map((s) => ({ ...s, items: s.items.filter((i) => (!i.perm || user.permissions.includes(i.perm)) && !(i.staffOnly && isRegular(user))) }))
    .filter((s) => s.items.length);

function useHash() {
  const [hash, setHash] = useState("dashboard");
  useEffect(() => {
    const read = () => setHash(window.location.hash.slice(1) || "dashboard");
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  return hash;
}

export default function Admin() {
  const [user, setUser] = useState(undefined); // undefined = checking, null = logged out

  useEffect(() => {
    const out = () => setUser(null);
    const update = (e) => setUser(e.detail); // the Account page changed the profile
    window.addEventListener("csit-logout", out);
    window.addEventListener("csit-me", update);
    if (localStorage.getItem(TOKEN)) api("/api/auth/me").then(setUser, out);
    else out();
    return () => { window.removeEventListener("csit-logout", out); window.removeEventListener("csit-me", update); };
  }, []);

  if (user === undefined) return <div className="grid min-h-screen place-items-center text-ink/50">Loading…</div>;
  if (!user) return <Login onLogin={setUser} />;
  return (
    <MeContext.Provider value={user}>
      <RunProvider>
        <Shell user={user} onSignOut={() => { localStorage.removeItem(TOKEN); setUser(null); }} />
      </RunProvider>
    </MeContext.Provider>
  );
}

function Shell({ user, onSignOut }) {
  const hash = useHash();
  const [menuOpen, setMenuOpen] = useState(false);
  const visible = visibleSections(user);
  const allItems = visible.flatMap((s) => s.items);
  const current = allItems.find((i) => i.id === hash) ?? allItems[0];
  const Section = current.component;
  const regular = isRegular(user);
  useEffect(() => setMenuOpen(false), [hash]);

  return (
    <div className="min-h-screen bg-[#f4f5f2]">
      <aside className={`fixed inset-y-0 left-0 z-40 flex flex-col w-64 text-white bg-ink transition-transform lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
          <Image src={Logo} alt="" className="w-auto h-9" />
          <div className="leading-tight">
            <p className="font-serif text-lg">CSIT Portal</p>
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/40">{positionName(user)}</p>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          {visible.map((s) => (
            <div key={s.group ?? "top"} className="mb-5">
              {s.group && <p className="px-3 mb-2 text-[10px] uppercase tracking-[0.25em] text-white/35">{s.group}</p>}
              {s.items.map((i) => (
                <a
                  key={i.id}
                  href={`#${i.id}`}
                  aria-current={i.id === current.id ? "page" : undefined}
                  className={`flex items-center gap-3 px-3 py-2 mb-0.5 text-sm transition ${i.id === current.id ? "bg-white text-ink" : "text-white/75 hover:bg-white/10 hover:text-white"}`}
                >
                  <i className={`bi ${i.icon} text-base`} /> {i.name}
                </a>
              ))}
            </div>
          ))}
        </nav>
        <div className="px-5 py-4 text-sm border-t border-white/10">
          <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-2 mb-3 text-white/70 hover:text-white">
            <i className="bi bi-box-arrow-up-right" /> View website
          </a>
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 truncate text-white/60"><i className="bi bi-person-circle" /> {user.full_name || user.username}</span>
            <button type="button" onClick={onSignOut} className="text-xs underline text-white/60 hover:text-white">Sign out</button>
          </div>
        </div>
      </aside>
      {menuOpen && <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className="fixed inset-0 z-30 bg-ink/40 lg:hidden" />}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center gap-4 px-6 py-4 bg-white border-b md:px-10 border-ink/10">
          <button type="button" className={`text-2xl ${regular ? "hidden" : "lg:hidden"}`} aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <i className="bi bi-list" />
          </button>
          <div className="min-w-0">
            <h1 className="flex items-center gap-2 font-serif text-2xl tracking-tight"><i className={`bi ${current.icon} text-leaf text-xl`} /> {current.name}</h1>
            {current.hint && <p className="text-sm truncate text-ink/55">{current.hint}</p>}
          </div>
          {regular && (
            <button type="button" onClick={onSignOut} className="ml-auto text-xl lg:hidden text-ink/50 hover:text-ink" aria-label="Sign out" title="Sign out">
              <i className="bi bi-box-arrow-right" />
            </button>
          )}
        </header>
        <main className={`px-4 py-6 md:px-10 md:py-8 ${regular ? "pb-28 lg:pb-8" : ""}`}>
          <Section key={current.id} />
        </main>
      </div>

      {/* Phones, students and teachers: bottom tabs instead of the side menu. */}
      {regular && (
        <nav aria-label="Sections" className="fixed inset-x-0 bottom-0 z-30 flex bg-white border-t shadow-[0_-4px_20px_rgba(11,61,26,0.06)] lg:hidden border-ink/10 pb-[env(safe-area-inset-bottom)]">
          {allItems.map((i) => (
            <a
              key={i.id}
              href={`#${i.id}`}
              aria-current={i.id === current.id ? "page" : undefined}
              className={`flex flex-col items-center flex-1 gap-1 py-2.5 text-[11px] transition ${i.id === current.id ? "text-leaf font-semibold" : "text-ink/50 hover:text-ink"}`}
            >
              <i className={`bi ${TABS[i.id]?.[i.id === current.id ? 1 : 0] ?? i.icon} text-xl leading-none`} />
              {TABS[i.id]?.[2] ?? i.name}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}

function Login({ onLogin }) {
  const [error, setError] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    try {
      const { token, user } = await api("/api/auth/login", {
        method: "POST",
        body: { username: f.get("username"), password: f.get("password") },
      });
      localStorage.setItem(TOKEN, token);
      onLogin(user);
    } catch (err) {
      setError(err.message);
    }
  };
  return (
    <div className="grid min-h-screen px-6 place-items-center bg-[#f4f5f2]">
      <form onSubmit={submit} className={`${card} flex flex-col w-full max-w-sm gap-5 p-8 shadow-xl shadow-ink/5`}>
        <div className="flex items-center gap-3">
          <Image src={Logo} alt="" className="w-auto h-10" />
          <div>
            <p className="font-serif text-2xl">CSIT Portal</p>
            <p className="text-xs text-ink/50">Sign in with the account the association gave you</p>
          </div>
        </div>
        <label className={label}>Username<input name="username" required autoComplete="username" className={`mt-1 ${input}`} /></label>
        <label className={label}>Password<input name="password" type="password" required autoComplete="current-password" className={`mt-1 ${input}`} /></label>
        {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
        <button className={btnSolid}>Sign in</button>
      </form>
    </div>
  );
}

// ------------------------------------------------------------------ dashboard

function Dashboard() {
  return useCan("site") ? <SiteDashboard /> : <MemberHome />;
}

function MemberHome() {
  const me = useMe();
  const [posts, setPosts] = useState(null);
  const canWrite = useCan("blog.write");
  useEffect(() => { if (canWrite) api("/api/admin/posts").then(setPosts, () => setPosts([])); }, [canWrite]);
  const shortcuts = visibleSections(me).flatMap((s) => s.items).filter((i) => i.id !== "dashboard");
  return (
    <div className="space-y-6">
      <section className={`${card} p-6`}>
        <p className="font-serif text-3xl">Hello, {(me.full_name || me.username).split(" ")[0]}.</p>
        <p className="mt-1 text-sm text-ink/60">Signed in as {positionName(me)}.</p>
        <div className="flex flex-wrap gap-2 mt-5">
          {shortcuts.map((i) => <a key={i.id} href={`#${i.id}`} className={btn}><i className={`bi ${i.icon}`} /> {i.name}</a>)}
        </div>
      </section>
      {canWrite && (
        <section className={card}>
          <div className="flex items-center justify-between px-5 py-4 border-b border-ink/10">
            <h2 className="font-medium">Your posts</h2>
            <a href="#blog" className="text-sm text-leaf hover:underline">Write a post</a>
          </div>
          {!posts ? <p className="px-5 py-6 text-sm text-ink/50">Loading…</p> : posts.length === 0 ? (
            <p className="px-5 py-8 text-sm text-ink/50">You haven&apos;t written anything yet. Posts are published after a committee member reviews them.</p>
          ) : (
            <table className="w-full text-sm">
              <tbody>
                {posts.slice(0, 8).map((p) => (
                  <tr key={p.id} className="border-b border-ink/5 last:border-0">
                    <td className="px-5 py-3">{p.title}</td>
                    <td className="px-5 py-3 text-right">{p.published ? <Badge tone="green">Published</Badge> : p.submitted ? <Badge tone="amber">In review</Badge> : <Badge>Draft</Badge>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      )}
    </div>
  );
}

function SiteDashboard() {
  const [data, setData] = useState(null);
  useEffect(() => {
    Promise.all([api("/api/admin/posts"), api("/api/events"), api("/api/gallery"), api("/api/tenures"), api("/api/links")]).then(
      ([posts, events, photos, tenures, links]) => setData({ posts, events, photos, tenures, links }),
      (e) => setData({ error: e.message })
    );
  }, []);
  if (!data) return <p className="text-sm text-ink/50">Loading…</p>;
  if (data.error) return <p className="text-sm text-red-800">Could not load the dashboard: {data.error}. If it says "Not Found", restart the API so it picks up the new endpoints.</p>;

  const current = data.tenures.find((t) => t.is_current);
  const drafts = data.posts.filter((p) => !p.published).length;
  const stats = [
    { id: "blog", label: "Blog posts", value: data.posts.length, note: drafts ? `${drafts} draft${drafts > 1 ? "s" : ""}` : "All published" },
    { id: "events", label: "Events", value: data.events.length, note: data.events[0] ? `Latest: ${data.events[0].title}` : "None yet" },
    { id: "gallery", label: "Photos", value: data.photos.length, note: "Across all years" },
    { id: "committee", label: "Committee", value: current?.members.length ?? 0, note: current ? `Tenure ${current.label}` : "No current tenure" },
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <a key={s.id} href={`#${s.id}`} className={`${card} block p-5 transition hover:border-ink/30 hover:shadow-lg hover:shadow-ink/5`}>
            <p className="text-xs uppercase tracking-[0.2em] text-ink/50">{s.label}</p>
            <p className="mt-2 font-serif text-4xl">{s.value}</p>
            <p className="mt-1 text-xs truncate text-ink/50">{s.note}</p>
          </a>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_20rem]">
        <section className={card}>
          <div className="flex items-center justify-between px-5 py-4 border-b border-ink/10">
            <h2 className="font-medium">Recent posts</h2>
            <a href="#blog" className="text-sm text-leaf hover:underline">Manage blog</a>
          </div>
          {data.posts.length === 0 ? (
            <p className="px-5 py-8 text-sm text-ink/50">No posts yet. <a href="#blog" className="underline">Write the first one.</a></p>
          ) : (
            <table className="w-full text-sm">
              <tbody>
                {data.posts.slice(0, 6).map((p) => (
                  <tr key={p.id} className="border-b border-ink/5 last:border-0">
                    <td className="px-5 py-3">{p.title}</td>
                    <td className="px-5 py-3 text-right">{p.published ? <Badge tone="green">Published</Badge> : <Badge tone="amber">Draft</Badge>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        <section className={`${card} p-5`}>
          <h2 className="mb-4 font-medium">Quick actions</h2>
          <div className="grid gap-2">
            <a href="#blog" className={btn}><i className="bi bi-pencil-square" /> Write a post</a>
            <a href="#events" className={btn}><i className="bi bi-calendar-plus" /> Add an event</a>
            <a href="#gallery" className={btn}><i className="bi bi-cloud-upload" /> Upload photos</a>
            <a href="#navigation" className={btn}><i className="bi bi-link-45deg" /> Edit menu links</a>
          </div>
        </section>
      </div>
    </div>
  );
}
