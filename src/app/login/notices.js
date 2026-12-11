"use client";

// Notices: short announcements on /notices. Secretary, Vice President and superadmins.
import { useEffect, useState } from "react";
import { Badge, Empty, ListItem, Loading, Split, api, btn, btnDanger, btnSolid, card, input, label, useRun } from "./kit";

const blank = { title: "", body: "", pinned: false };

export default function Notices() {
  const [notices, setNotices] = useState(null);
  const [selected, setSelected] = useState(null);
  const load = () => api("/api/notices").then(setNotices);
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (!notices) return <Loading />;
  const notice = notices.find((n) => n.id === selected);

  return (
    <Split
      list={
        <>
          <div className="p-3 border-b border-ink/10">
            <button type="button" onClick={() => setSelected("new")} className={`w-full ${selected === "new" ? btnSolid : btn}`}><i className="bi bi-megaphone" /> New notice</button>
          </div>
          {notices.length === 0 && <p className="p-4 text-sm text-ink/50">No notices yet.</p>}
          {notices.map((n) => (
            <ListItem
              key={n.id}
              active={n.id === selected}
              onClick={() => setSelected(n.id)}
              title={n.title}
              meta={`${n.created_at.slice(0, 10)} · ${n.author}`}
              badge={n.pinned && <Badge tone="green">Pinned</Badge>}
            />
          ))}
        </>
      }
    >
      {selected === "new" ? (
        <NoticeForm key="new" notice={blank} onSaved={async (n) => { await load(); setSelected(n.id); }} />
      ) : notice ? (
        <NoticeForm key={notice.id} notice={notice} onSaved={load} onDeleted={async () => { setSelected(null); await load(); }} />
      ) : (
        <Empty icon="bi-megaphone">Select a notice, or post a new one. Notices appear on the public Notices page right away.</Empty>
      )}
    </Split>
  );
}

function NoticeForm({ notice, onSaved, onDeleted }) {
  const run = useRun();
  const [form, setForm] = useState({ title: notice.title, body: notice.body, pinned: notice.pinned });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    run(
      async () => onSaved(await api(notice.id ? `/api/notices/${notice.id}` : "/api/notices", { method: notice.id ? "PUT" : "POST", body: form })),
      notice.id ? "Notice saved." : "Notice posted."
    );
  };
  const remove = () => {
    if (confirm(`Delete "${notice.title}"?`)) run(async () => { await api(`/api/notices/${notice.id}`, { method: "DELETE" }); await onDeleted(); }, "Notice deleted.");
  };

  return (
    <form onSubmit={submit} className={`${card} p-6 space-y-4`}>
      <input value={form.title} onChange={set("title")} required maxLength={200} placeholder="Notice title" aria-label="Title" className="w-full font-serif text-3xl bg-transparent border-b border-ink/10 focus:outline-none focus:border-leaf" />
      <label className={label}>
        Details <span className="font-normal text-ink/40">· blank line = new paragraph, *green italic*, _italic_</span>
        <textarea value={form.body} onChange={set("body")} rows={10} maxLength={20000} className={`mt-1 ${input}`} />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={form.pinned} onChange={set("pinned")} /> Pin to the top
      </label>
      <div className="flex flex-wrap gap-2 pt-2 border-t border-ink/10">
        <button className={btnSolid}><i className="bi bi-check2" /> {notice.id ? "Save" : "Post notice"}</button>
        {notice.id && <span className="self-center text-xs text-ink/50">Posted by {notice.author} on {notice.created_at.slice(0, 10)}</span>}
        {notice.id && <button type="button" className={`${btnDanger} ml-auto`} onClick={remove}><i className="bi bi-trash" /> Delete</button>}
      </div>
    </form>
  );
}
