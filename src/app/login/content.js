"use client";

import { useEffect, useState } from "react";
import { contentDefaults, contentGroups } from "@/data/content";
import { Badge, ListItem, Loading, Split, api, btn, btnSolid, card, input, useRun } from "./kit";

export default function SiteText() {
  const [overrides, setOverrides] = useState(null);
  const [group, setGroup] = useState(contentGroups[0][0]);
  const [query, setQuery] = useState("");
  const run = useRun();
  const load = () => api("/api/content").then(setOverrides);
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!overrides) return <Loading />;
  const q = query.trim().toLowerCase();
  const keys = q
    ? Object.keys(contentDefaults).filter((k) => `${k} ${overrides[k] ?? contentDefaults[k]}`.toLowerCase().includes(q))
    : Object.keys(contentGroups.find(([g]) => g === group)[1]);

  return (
    <Split
      list={
        <>
          <div className="p-3 border-b border-ink/10">
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search all text…" className={input} />
          </div>
          {contentGroups.map(([g, fields]) => {
            const edited = Object.keys(fields).filter((k) => k in overrides).length;
            return (
              <ListItem
                key={g}
                active={!q && g === group}
                onClick={() => { setQuery(""); setGroup(g); }}
                title={g}
                meta={`${Object.keys(fields).length} fields`}
                badge={edited > 0 && <Badge tone="green">{edited} edited</Badge>}
              />
            );
          })}
        </>
      }
    >
      <div className="space-y-4">
        <p className={`${card} p-4 text-sm text-ink/65`}>
          <i className="mr-2 bi bi-info-circle text-leaf" />
          <code>*green italic*</code>, <code>_italic_</code>, <code>[link text](/page)</code>. A new line is a line break; a blank line starts a
          new paragraph. List fields take one item per line, split into two parts with <code>|</code>.
        </p>
        {keys.length === 0 && <p className="text-sm text-ink/50">Nothing matches “{query}”.</p>}
        {keys.map((key) => (
          <ContentField
            key={key}
            name={key}
            value={overrides[key] ?? contentDefaults[key]}
            edited={key in overrides}
            onSave={(value) => run(async () => { await api(`/api/content/${key}`, { method: "PUT", body: { value } }); await load(); })}
            onReset={() => run(async () => { await api(`/api/content/${key}`, { method: "DELETE" }); await load(); }, "Reset to default.")}
          />
        ))}
      </div>
    </Split>
  );
}

function ContentField({ name, value, edited, onSave, onReset }) {
  const [draft, setDraft] = useState(value);
  useEffect(() => setDraft(value), [value]);
  const rows = Math.min(12, Math.max(2, Math.ceil(draft.length / 90) + draft.split("\n").length - 1));
  return (
    <div className={`${card} p-4`}>
      <label className="flex items-center gap-2 mb-2 font-mono text-xs text-ink/60" htmlFor={name}>
        {name} {edited && <Badge tone="green">edited</Badge>}
      </label>
      <textarea id={name} rows={rows} value={draft} onChange={(e) => setDraft(e.target.value)} className={input} />
      <div className="flex gap-2 mt-3">
        <button type="button" className={btnSolid} disabled={draft === value} onClick={() => onSave(draft)}>Save</button>
        {draft !== value && <button type="button" className={btn} onClick={() => setDraft(value)}>Cancel</button>}
        {edited && <button type="button" className={`${btn} ml-auto`} onClick={onReset}>Reset to default</button>}
      </div>
    </div>
  );
}
