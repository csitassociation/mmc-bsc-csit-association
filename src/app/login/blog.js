"use client";
/* eslint-disable @next/next/no-img-element -- CMS uploads are already resized server-side */

import { useEffect, useRef, useState } from "react";
import { mediaUrl } from "@/lib/api";
import { Prose, readingStats } from "@/lib/rich";
import { Badge, Empty, ListItem, Loading, Split, api, btn, btnDanger, btnSolid, card, fileForm, input, label, useCan, useMe, useRun } from "./kit";

const today = () => new Date().toISOString().slice(0, 10);
const status = (p) => (!p.published ? (p.submitted ? "review" : "draft") : p.published_at > today() ? "scheduled" : "published");
const STATUS_BADGE = {
  draft: <Badge tone="amber">Draft</Badge>,
  review: <Badge tone="amber">In review</Badge>,
  scheduled: <Badge>Scheduled</Badge>,
  published: <Badge tone="green">Published</Badge>,
};

// The editable fields of a post, as the form holds them (tags as "a, b").
const toForm = (p) => ({
  title: p.title ?? "",
  slug: p.slug ?? "",
  excerpt: p.excerpt ?? "",
  body: p.body ?? "",
  author: p.author ?? "",
  tags: (p.tags ?? []).join(", "),
  featured: !!p.featured,
  published_at: p.published_at ?? "",
});
const backupKey = (id) => `csit-post-backup-${id ?? "new"}`;

export default function Blog() {
  const [posts, setPosts] = useState(null);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const dirty = useRef(false); // set by the open editor, so switching posts can warn
  const load = () => api("/api/admin/posts").then(setPosts);
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (!posts) return <Loading />;

  const select = (id) => {
    if (id === selected || (dirty.current && !confirm("Leave this post? Your unsaved changes are kept as a local backup."))) return;
    dirty.current = false;
    setSelected(id);
  };
  const q = query.trim().toLowerCase();
  const matches = (p) => !q || `${p.title} ${p.tags.join(" ")} ${p.author}`.toLowerCase().includes(q);
  const inFilter = (p, f) => f === "all" || status(p) === f;
  const shown = posts.filter((p) => inFilter(p, filter) && matches(p));
  const created = async (p) => { await load(); dirty.current = false; setSelected(p.id); };

  // An open post gets the full width: the list hides until you go back.
  if (selected) {
    return (
      <div className="space-y-4">
        <button type="button" onClick={() => select(null)} className="inline-flex items-center gap-2 text-sm text-ink/60 hover:text-leaf">
          <i className="bi bi-arrow-left" /> All posts
        </button>
        {selected === "new" ? (
          <PostEditor key="new" post={{}} dirtyRef={dirty} onSaved={created} onCreated={created} />
        ) : (
          <PostLoader key={selected} id={selected} dirtyRef={dirty} reloadList={load} onCreated={created} onDeleted={() => { dirty.current = false; setSelected(null); }} />
        )}
      </div>
    );
  }

  return (
    <Split
      list={
        <>
          <div className="p-3 space-y-3 border-b border-ink/10">
            <button type="button" onClick={() => select("new")} className={`w-full ${selected === "new" ? btnSolid : btn}`}><i className="bi bi-pencil-square" /> New post</button>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search title, tag, author…" className={input} />
            <div className="grid grid-cols-5 text-[11px] border border-ink/15">
              {["all", "review", "published", "scheduled", "draft"].map((f) => (
                <button key={f} type="button" onClick={() => setFilter(f)} className={`py-1.5 capitalize ${filter === f ? "bg-ink text-white" : "hover:bg-paper"}`}>
                  {f === "draft" ? "Drafts" : f} <span className="opacity-60">{posts.filter((p) => inFilter(p, f)).length}</span>
                </button>
              ))}
            </div>
          </div>
          {shown.length === 0 && <p className="p-4 text-sm text-ink/50">Nothing here.</p>}
          {shown.map((p) => (
            <ListItem
              key={p.id}
              active={p.id === selected}
              onClick={() => select(p.id)}
              title={<>{p.featured && <i className="mr-1.5 bi bi-star-fill text-amber-500" title="Featured" />}{p.title}</>}
              meta={[status(p) === "draft" ? `Edited ${p.updated_at.slice(0, 10)}` : p.published_at, p.tags.join(", ")].filter(Boolean).join(" · ")}
              badge={status(p) !== "published" && STATUS_BADGE[status(p)]}
            />
          ))}
        </>
      }
    >
      <Empty icon="bi-journal-richtext">Select a post, or write a new one.</Empty>
    </Split>
  );
}

function PostLoader({ id, reloadList, onDeleted, ...rest }) {
  const [post, setPost] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => { api(`/api/admin/posts/${id}`).then(setPost, (e) => setError(e.message)); }, [id]);
  if (error) return <p className="text-sm text-red-800">Could not load this post: {error}</p>;
  if (!post) return <Loading />;
  return <PostEditor {...rest} post={post} onSaved={async (p) => { setPost(p); await reloadList(); }} onDeleted={async () => { await reloadList(); onDeleted(); }} />;
}

function PostEditor({ post, dirtyRef, onSaved, onCreated, onDeleted }) {
  const run = useRun();
  const me = useMe();
  // Members' "publish" submits the post for review; moderators (executive committee) publish directly.
  const moderator = useCan("blog.moderate");
  const [form, setForm] = useState(() => toForm(post));
  const [mode, setMode] = useState("split");
  const [backup, setBackup] = useState(null);
  const body = useRef(null);
  const saved = toForm(post);
  const dirty = JSON.stringify(form) !== JSON.stringify(saved);
  const st = post.id ? status(post) : "new";
  const { words, minutes } = readingStats(form.body);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  // ---- unsaved changes: warn on leave, keep a local backup, offer to restore it
  useEffect(() => { dirtyRef.current = dirty; }, [dirty, dirtyRef]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    const t = setTimeout(() => localStorage.setItem(backupKey(post.id), JSON.stringify({ at: Date.now(), form })), 800);
    return () => { window.removeEventListener("beforeunload", warn); clearTimeout(t); };
  }, [dirty, form, post.id]);
  useEffect(() => {
    try {
      const b = JSON.parse(localStorage.getItem(backupKey(post.id)));
      if (b && JSON.stringify(b.form) !== JSON.stringify(toForm(post))) setBackup(b);
    } catch {}
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const dropBackup = () => { localStorage.removeItem(backupKey(post.id)); setBackup(null); };

  // ---- saving
  const save = (published) => {
    if (!form.title.trim()) return run(async () => { throw new Error("Add a title before saving."); });
    const verb = !moderator
      ? published ? "Sent for review. A committee member will publish it." : post.published ? "Taken offline." : "Draft saved."
      : published ? (post.published ? "Post updated." : form.published_at > today() ? "Post scheduled." : "Post published.") : post.published ? "Moved back to drafts." : "Draft saved.";
    return run(async () => {
      const payload = { ...form, slug: form.slug.trim() || null, published, published_at: form.published_at || null };
      const result = await api(post.id ? `/api/admin/posts/${post.id}` : "/api/admin/posts", { method: post.id ? "PUT" : "POST", body: payload });
      localStorage.removeItem(backupKey(post.id));
      setBackup(null);
      setForm(toForm(result));
      dirtyRef.current = false;
      await onSaved(result);
    }, verb);
  };
  const saveRef = useRef(save);
  saveRef.current = save;
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") { e.preventDefault(); saveRef.current(!!post.published); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [post.published]);

  const duplicate = () =>
    run(async () => {
      const copy = await api("/api/admin/posts", { method: "POST", body: { ...form, title: `${form.title} (copy)`, slug: null, featured: false, published: false, published_at: null } });
      await onCreated(copy);
    }, "Copy created as a draft.");
  const remove = () => {
    if (confirm(`Delete "${post.title}" permanently?`)) run(async () => { await api(`/api/admin/posts/${post.id}`, { method: "DELETE" }); localStorage.removeItem(backupKey(post.id)); await onDeleted(); }, "Post deleted.");
  };
  const cover = (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (file) run(async () => onSaved(await api(`/api/admin/posts/${post.id}/cover`, { method: "POST", form: fileForm(file) })), "Cover uploaded.");
  };
  const removeCover = () => run(async () => onSaved(await api(`/api/admin/posts/${post.id}/cover`, { method: "DELETE" })), "Cover removed.");

  // ---- body editing helpers
  /** Replace the selection with before + (selection or placeholder) + after, and select the inner text. */
  const insert = (before, after = "", placeholder = "") => {
    const el = body.current;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e, value } = el;
    const text = value.slice(s, e) || placeholder;
    setForm((f) => ({ ...f, body: value.slice(0, s) + before + text + after + value.slice(e) }));
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s + before.length, s + before.length + text.length); });
  };
  /** Same, but as its own block (blank lines around it). */
  const block = (prefix, placeholder = "", suffix = "") => {
    const before = body.current?.value.slice(0, body.current.selectionStart) ?? "";
    const lead = !before || before.endsWith("\n\n") ? "" : before.endsWith("\n") ? "\n" : "\n\n";
    insert(lead + prefix, suffix + "\n\n", placeholder);
  };
  const link = () => {
    const url = prompt("Link address (https://…, /page or mailto:)", "https://");
    if (url && /^(https?:\/\/|mailto:|tel:|\/|#)\S+$/.test(url)) insert("[", `](${url})`, "link text");
  };
  const youtube = () => {
    const url = prompt("YouTube video link");
    if (url) block(url.trim());
  };
  const uploadImages = (files) => {
    const images = [...files].filter((f) => f.type.startsWith("image/"));
    if (!images.length) return false;
    run(async () => {
      const urls = [];
      for (const f of images) urls.push((await api("/api/admin/uploads", { method: "POST", form: fileForm(f) })).url);
      block(urls.map((u) => `![](${u})`).join("\n\n"));
    }, images.length > 1 ? `${images.length} images inserted. Add captions between the [ ].` : "Image inserted. Add a caption between the [ ].");
    return true;
  };
  const onKeyDown = (e) => {
    if (!(e.metaKey || e.ctrlKey)) return;
    const k = e.key.toLowerCase();
    const action = { b: () => insert("**", "**", "bold"), i: () => insert("_", "_", "italic"), k: link }[k];
    if (action) { e.preventDefault(); action(); }
  };

  const tools = [
    [["bi-type-h2", "Heading", () => block("## ", "Heading")], ["bi-type-h3", "Subheading", () => block("### ", "Subheading")]],
    [["bi-type-bold", "Bold (Ctrl/Cmd+B)", () => insert("**", "**", "bold")], ["bi-type-italic", "Italic (Ctrl/Cmd+I)", () => insert("_", "_", "italic")], ["bi-brush", "Green italic", () => insert("*", "*", "highlight")], ["bi-code", "Inline code", () => insert("`", "`", "code")]],
    [["bi-link-45deg", "Link (Ctrl/Cmd+K)", link], ["bi-list-ul", "Bullet list", () => block("- ", "item")], ["bi-list-ol", "Numbered list", () => block("1. ", "item")], ["bi-quote", "Quote", () => block("> ", "quote")]],
    [["bi-code-square", "Code block", () => block("```\n", "code", "\n```")], ["bi-hr", "Divider", () => block("---")], ["bi-youtube", "YouTube video", youtube]],
  ];

  return (
    <div className="space-y-5">
      {/* ---- action bar */}
      <div className={`${card} sticky top-[5.25rem] z-10 flex flex-wrap items-center gap-3 p-3 shadow-sm`}>
        {st === "new" ? <Badge>New</Badge> : STATUS_BADGE[st]}
        {post.slug && st !== "draft" && (
          <a href={`/blog/${post.slug}`} target="_blank" rel="noreferrer" className="text-sm text-leaf hover:underline">/blog/{post.slug} <i className="bi bi-box-arrow-up-right" /></a>
        )}
        <span className="text-xs text-ink/50">
          {dirty ? <span className="text-amber-700">● Unsaved changes</span> : post.updated_at && `Saved ${new Date(post.updated_at).toLocaleString()}`}
        </span>
        <span className="flex flex-wrap gap-2 ml-auto">
          {post.id && (
            <>
              <button type="button" className={btn} onClick={duplicate} title="Duplicate as a new draft" aria-label="Duplicate"><i className="bi bi-copy" /></button>
              <button type="button" className={btnDanger} onClick={remove} title="Delete post" aria-label="Delete post"><i className="bi bi-trash" /></button>
            </>
          )}
          {!moderator ? (
            <>
              <button type="button" className={btn} onClick={() => save(false)} title="Ctrl/Cmd+S">{post.published ? "Take offline" : "Save draft"}</button>
              <button type="button" className={btnSolid} onClick={() => save(true)} title={post.published ? "Editing a live post takes it offline until it is approved again." : undefined}>
                <i className="bi bi-send" /> {post.published ? "Submit changes for review" : post.submitted ? "Update submission" : "Submit for review"}
              </button>
            </>
          ) : post.published ? (
            <>
              <button type="button" className={btn} onClick={() => save(false)}>Unpublish</button>
              <button type="button" className={btnSolid} onClick={() => save(true)} title="Ctrl/Cmd+S"><i className="bi bi-check2" /> Update</button>
            </>
          ) : (
            <>
              <button type="button" className={btn} onClick={() => save(false)} title="Ctrl/Cmd+S">Save draft</button>
              <button type="button" className={btnSolid} onClick={() => save(true)}>
                <i className="bi bi-send" /> {form.published_at > today() ? "Schedule" : "Publish"}
              </button>
            </>
          )}
        </span>
      </div>

      {backup && (
        <div className="flex flex-wrap items-center gap-3 p-4 text-sm border bg-amber-50 border-amber-300 text-amber-900">
          <i className="bi bi-life-preserver" /> Unsaved changes from {new Date(backup.at).toLocaleString()} were found on this device.
          <span className="flex gap-2 ml-auto">
            <button type="button" className={btnSolid} onClick={() => { setForm(backup.form); setBackup(null); }}>Restore</button>
            <button type="button" className={btn} onClick={dropBackup}>Discard</button>
          </span>
        </div>
      )}

      <div className="grid gap-5 2xl:grid-cols-[1fr_19rem]">
        {/* ---- main column */}
        <div className={`${card} p-5 md:p-6 space-y-4 min-w-0`}>
          <label className={label}>
            Title
            <input value={form.title} onChange={set("title")} maxLength={200} placeholder="Give your post a title" className="block w-full py-1 mt-1 font-serif text-3xl bg-transparent border-b-2 text-ink border-ink/15 focus:outline-none focus:border-leaf md:text-4xl" />
          </label>
          <label className={label}>
            Excerpt <span className="font-normal text-ink/40">· shown on the blog list and in link previews ({form.excerpt.length}/400)</span>
            <textarea value={form.excerpt} onChange={set("excerpt")} rows={2} maxLength={400} className={`mt-1 ${input}`} />
          </label>

          <div>
            <div className="flex flex-wrap items-center gap-1 px-2 py-1.5 border border-b-0 border-ink/20 bg-paper/50">
              <span className="flex mr-1 border border-ink/15">
                {[["write", "bi-pencil"], ["split", "bi-layout-split"], ["preview", "bi-eye"]].map(([m, icon]) => (
                  <button key={m} type="button" onClick={() => setMode(m)} className={`px-2.5 py-1 text-xs capitalize ${mode === m ? "bg-ink text-white" : "bg-white hover:text-leaf"}`}>
                    <i className={`bi ${icon} mr-1`} />{m}
                  </button>
                ))}
              </span>
              {mode !== "preview" &&
                tools.map((group, gi) => (
                  <span key={gi} className="flex items-center pl-1 ml-1 border-l border-ink/15">
                    {group.map(([icon, name, fn]) => (
                      <button key={name} type="button" onClick={fn} title={name} aria-label={name} className="px-2 py-1 hover:bg-white hover:text-leaf"><i className={`bi ${icon}`} /></button>
                    ))}
                  </span>
                ))}
              {mode !== "preview" && (
                <label title="Insert images (or paste / drop them in the text)" className="px-2 py-1 ml-1 border-l cursor-pointer border-ink/15 hover:bg-white hover:text-leaf">
                  <i className="bi bi-image" /><span className="sr-only">Insert images</span>
                  <input type="file" accept="image/*" multiple onChange={(e) => { uploadImages(e.target.files); e.target.value = ""; }} className="sr-only" />
                </label>
              )}
            </div>
            <div className={`grid border border-ink/20 ${mode === "split" ? "lg:grid-cols-2" : ""}`}>
              {mode !== "preview" && (
                <textarea
                  ref={body}
                  value={form.body}
                  onChange={set("body")}
                  onKeyDown={onKeyDown}
                  onPaste={(e) => uploadImages(e.clipboardData.files) && e.preventDefault()}
                  onDrop={(e) => uploadImages(e.dataTransfer.files) && e.preventDefault()}
                  rows={26}
                  aria-label="Body"
                  placeholder={"Start writing…\n\nLeave a blank line between paragraphs. Paste or drop images straight in."}
                  className="w-full p-4 font-mono text-sm leading-relaxed bg-white resize-y focus:outline-none"
                />
              )}
              {mode !== "write" && (
                <div className={`p-6 space-y-5 overflow-y-auto leading-relaxed text-ink/80 bg-[#fbfbf9] ${mode === "split" ? "max-h-[42rem] border-t lg:border-t-0 lg:border-l border-ink/15" : "min-h-[30rem]"}`}>
                  {form.title && <h1 className="font-serif text-3xl tracking-tight text-ink">{form.title}</h1>}
                  {form.body.trim() ? <Prose text={form.body} /> : <p className="text-ink/40">The preview appears here as you write.</p>}
                </div>
              )}
            </div>
            <p className="flex justify-between px-1 pt-2 text-xs text-ink/50">
              <span>{words} words · {minutes} min read</span>
              <span>Ctrl/Cmd+S saves · B, I, K for bold, italic, link</span>
            </p>
          </div>
        </div>

        {/* ---- settings column */}
        <aside className="space-y-5">
          {!moderator ? (
            <div className={`${card} p-5 text-sm leading-relaxed text-ink/65`}>
              <p className="mb-1 font-medium text-ink">Publishing</p>
              Submit your post when it is ready. A member of the executive committee reviews it and publishes it on the blog.
              {post.submitted && <p className="mt-2 text-amber-700">Waiting for review.</p>}
            </div>
          ) : (
          <div className={`${card} p-5 space-y-4`}>
            <p className="text-sm font-medium">Publishing</p>
            <label className={label}>
              Publish date
              <input type="date" value={form.published_at} onChange={set("published_at")} className={`mt-1 ${input}`} />
              <span className="block mt-1 font-normal text-ink/45">
                {form.published_at > today() ? "In the future: the post goes live on this date." : "Empty = today, when you publish."}
              </span>
            </label>
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" checked={form.featured} onChange={set("featured")} className="mt-1" />
              <span>Featured<span className="block text-xs text-ink/50">Shown large at the top of the blog.</span></span>
            </label>
          </div>
          )}

          <div className={`${card} p-5 space-y-4`}>
            <p className="text-sm font-medium">Details</p>
            {/* Set by the API from whoever creates the post; not editable. */}
            <p className={label}>Author<span className="block mt-1 text-sm font-normal text-ink">{post.id ? post.author : me?.full_name || me?.username}</span></p>
            <label className={label}>
              Tags <span className="font-normal text-ink/40">· comma-separated</span>
              <input value={form.tags} onChange={set("tags")} placeholder="events, hackathon" className={`mt-1 ${input}`} />
            </label>
            {form.tags && (
              <div className="flex flex-wrap gap-1.5 -mt-2">
                {form.tags.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean).map((t) => <Badge key={t}>#{t}</Badge>)}
              </div>
            )}
            <label className={label}>
              URL
              <span className="flex items-center mt-1">
                <span className="px-2 py-2 text-sm border border-r-0 bg-paper/60 border-ink/20 text-ink/50">/blog/</span>
                <input value={form.slug} onChange={set("slug")} maxLength={140} placeholder="made from the title" className={input} />
              </span>
              <span className="block mt-1 font-normal text-ink/45">Clear it to rebuild from the title.</span>
            </label>
          </div>

          <div className={`${card} p-5`}>
            <p className="mb-3 text-sm font-medium">Cover image</p>
            {!post.id ? (
              <p className="text-xs text-ink/50">Save the post once, then add a cover.</p>
            ) : (
              <>
                {post.cover && <img src={mediaUrl(post.cover)} alt="" className="w-full mb-3 border aspect-[16/10] object-cover border-ink/10" />}
                <div className="flex gap-2">
                  <label className={`${btn} cursor-pointer flex-1`}>
                    <i className="bi bi-upload" /> {post.cover ? "Replace" : "Upload"}
                    <input type="file" accept="image/*" onChange={cover} className="sr-only" />
                  </label>
                  {post.cover && <button type="button" className={btnDanger} onClick={removeCover} aria-label="Remove cover"><i className="bi bi-x-lg" /></button>}
                </div>
              </>
            )}
          </div>

          <details className={`${card} p-5 text-xs leading-relaxed text-ink/60`}>
            <summary className="text-sm font-medium cursor-pointer text-ink">Formatting guide</summary>
            <ul className="mt-3 space-y-1.5">
              <li><code>## Heading</code> · <code>### Subheading</code></li>
              <li><code>**bold**</code> · <code>_italic_</code> · <code>*green italic*</code> · <code>`code`</code></li>
              <li><code>[text](https://…)</code> link</li>
              <li><code>- item</code> or <code>1. item</code> lists, <code>&gt; quote</code></li>
              <li><code>```</code> code block <code>```</code> · <code>---</code> divider</li>
              <li><code>![caption](image)</code> or a YouTube link on its own line</li>
              <li>Leave a blank line between blocks.</li>
            </ul>
          </details>
        </aside>
      </div>
    </div>
  );
}
