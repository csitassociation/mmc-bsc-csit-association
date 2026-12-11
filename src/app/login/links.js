"use client";

import { useEffect, useState } from "react";
import { defaultLinks, linkLocations } from "@/data/links";
import { Badge, Loading, api, btn, btnDanger, btnSolid, card, input, useRun } from "./kit";

const linkBody = (f, location, sort_order) => ({
  location,
  label: f.get("label"),
  url: f.get("url"),
  new_tab: f.get("new_tab") === "on",
  sort_order,
});
const URL_PATTERN = "(https?://|mailto:|tel:|/|#)\\S*";

export default function Navigation() {
  const [links, setLinks] = useState(null);
  const load = () => api("/api/links").then(setLinks);
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (!links) return <Loading />;

  return (
    <div className="space-y-6">
      <p className={`${card} p-4 text-sm text-ink/65`}>
        <i className="mr-2 bi bi-info-circle text-leaf" />
        Use a page path like <code>/blog</code>, a full address like <code>https://…</code>, or <code>mailto:</code>/<code>tel:</code>.
        Turn on <em>new tab</em> for links that leave the site.
      </p>
      <div className="grid gap-6 2xl:grid-cols-2">
        {linkLocations.map(([slot, name]) => (
          <Slot key={slot} slot={slot} name={name} links={links.filter((l) => l.location === slot)} reload={load} />
        ))}
      </div>
    </div>
  );
}

function Slot({ slot, name, links, reload }) {
  const run = useRun();
  const custom = links.length > 0;

  const customize = () =>
    run(async () => {
      for (const [i, l] of defaultLinks[slot].entries()) {
        await api("/api/links", { method: "POST", body: { location: slot, label: l.label, url: l.url, new_tab: !!l.new_tab, sort_order: i } });
      }
      await reload();
    }, "Built-in links copied. You can edit them now.");

  const move = (index, delta) =>
    run(async () => {
      const order = [...links];
      [order[index], order[index + delta]] = [order[index + delta], order[index]];
      for (const [i, l] of order.entries()) {
        if (l.sort_order !== i) await api(`/api/links/${l.id}`, { method: "PUT", body: { ...l, sort_order: i } });
      }
      await reload();
    }, "Order saved.");

  const add = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const next = links.length ? Math.max(...links.map((l) => l.sort_order)) + 1 : 0;
    run(async () => {
      await api("/api/links", { method: "POST", body: linkBody(f, slot, next) });
      e.target.reset();
      await reload();
    }, "Link added.");
  };

  return (
    <section className={card}>
      <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-ink/10">
        <h2 className="font-medium">{name}</h2>
        {custom ? <Badge tone="green">{links.length} links</Badge> : <Badge>Built-in</Badge>}
      </div>

      {custom ? (
        <>
          {links.map((l, i) => (
            <LinkRow key={l.id} link={l} reload={reload} onUp={i > 0 ? () => move(i, -1) : null} onDown={i < links.length - 1 ? () => move(i, 1) : null} />
          ))}
          <form onSubmit={add} className="grid items-center gap-2 p-4 bg-paper/40 sm:grid-cols-[1fr_1.4fr_auto_auto]">
            <input name="label" required maxLength={80} placeholder="Label" className={input} />
            <input name="url" required pattern={URL_PATTERN} maxLength={500} placeholder="/page or https://…" className={input} />
            <label className="flex items-center gap-1.5 text-xs whitespace-nowrap"><input type="checkbox" name="new_tab" /> New tab</label>
            <button className={btnSolid}><i className="bi bi-plus-lg" /> Add</button>
          </form>
        </>
      ) : (
        <div className="p-5">
          <p className="mb-3 text-sm text-ink/60">The site shows these built-in links. Make them editable to change, reorder or add links.</p>
          <ul className="mb-4 text-sm divide-y divide-ink/5">
            {defaultLinks[slot].map((l) => (
              <li key={l.url} className="flex justify-between gap-4 py-2 text-ink/50">
                <span>{l.label}</span>
                <code className="text-xs truncate">{l.url}</code>
              </li>
            ))}
          </ul>
          <button type="button" className={btnSolid} onClick={customize}><i className="bi bi-pencil" /> Make editable</button>
        </div>
      )}
    </section>
  );
}

function LinkRow({ link: l, reload, onUp, onDown }) {
  const run = useRun();
  const save = (e) => {
    e.preventDefault();
    run(async () => { await api(`/api/links/${l.id}`, { method: "PUT", body: linkBody(new FormData(e.target), l.location, l.sort_order) }); await reload(); });
  };
  const remove = () => {
    if (confirm(`Remove "${l.label}"?`)) run(async () => { await api(`/api/links/${l.id}`, { method: "DELETE" }); await reload(); }, "Link removed.");
  };
  return (
    <form onSubmit={save} className="grid items-center gap-2 px-4 py-2.5 border-b border-ink/10 sm:grid-cols-[auto_1fr_1.4fr_auto_auto_auto]">
      <span className="flex flex-col text-xs leading-none">
        <button type="button" disabled={!onUp} onClick={onUp} aria-label="Move up" className="px-1 disabled:opacity-20 hover:text-leaf"><i className="bi bi-chevron-up" /></button>
        <button type="button" disabled={!onDown} onClick={onDown} aria-label="Move down" className="px-1 disabled:opacity-20 hover:text-leaf"><i className="bi bi-chevron-down" /></button>
      </span>
      <input name="label" defaultValue={l.label} required maxLength={80} className={input} aria-label="Label" />
      <input name="url" defaultValue={l.url} required pattern={URL_PATTERN} maxLength={500} className={input} aria-label="URL" />
      <label className="flex items-center gap-1.5 text-xs whitespace-nowrap"><input type="checkbox" name="new_tab" defaultChecked={l.new_tab} /> New tab</label>
      <button className={btn}>Save</button>
      <button type="button" className={btnDanger} onClick={remove} aria-label={`Remove ${l.label}`}><i className="bi bi-trash" /></button>
    </form>
  );
}
