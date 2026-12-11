"use client";
/* eslint-disable @next/next/no-img-element -- CMS uploads are already resized server-side */

import { useEffect, useState } from "react";
import { mediaUrl } from "@/lib/api";
import { Badge, Empty, ListItem, Loading, Split, api, btn, btnDanger, btnSolid, card, fileForm, input, label, useMe, useRun } from "./kit";

const memberBody = (f) => ({
  name: f.get("name"),
  role: f.get("role"),
  batch: f.get("batch"),
  is_leader: f.get("is_leader") === "on",
  sort_order: Number(f.get("sort_order") || 0),
});
const tenureBody = (f) => ({ label: f.get("label"), ad: f.get("ad"), is_current: f.get("is_current") === "on" });

export default function Committee() {
  const [tenures, setTenures] = useState(null);
  const [selected, setSelected] = useState(null);
  const run = useRun();
  const boss = useMe().role === "superadmin"; // only the President creates, deletes or edits past tenures
  const load = () => api("/api/tenures").then((t) => { setTenures(t); return t; });
  useEffect(() => { load().then((t) => setSelected((s) => s ?? (t.find((x) => x.is_current) ?? t[0])?.id ?? (boss ? "new" : null))); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!tenures) return <Loading />;
  const tenure = tenures.find((t) => t.id === selected);

  const createTenure = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    run(async () => {
      const t = await api("/api/tenures", { method: "POST", body: tenureBody(f) });
      await load();
      setSelected(t.id);
    }, "Tenure created.");
  };

  return (
    <Split
      list={
        <>
          {boss && (
            <div className="p-3 border-b border-ink/10">
              <button type="button" onClick={() => setSelected("new")} className={`w-full ${selected === "new" ? btnSolid : btn}`}><i className="bi bi-plus-lg" /> New tenure</button>
            </div>
          )}
          {tenures.map((t) => (
            <ListItem
              key={t.id}
              active={t.id === selected}
              onClick={() => setSelected(t.id)}
              title={`Tenure ${t.label}`}
              meta={`${t.members.length} members${t.ad ? ` · AD ${t.ad}` : ""}`}
              badge={t.is_current && <Badge tone="green">Current</Badge>}
            />
          ))}
        </>
      }
    >
      {selected === "new" && boss ? (
        <form onSubmit={createTenure} className={`${card} grid max-w-xl gap-4 p-6 sm:grid-cols-2`}>
          <h2 className="font-serif text-2xl sm:col-span-2">New tenure</h2>
          <label className={label}>Label (B.S.)<input name="label" required pattern="\d{3}/\d{3}" placeholder="084/085" className={`mt-1 ${input}`} /></label>
          <label className={label}>AD<input name="ad" placeholder="027/028" className={`mt-1 ${input}`} /></label>
          <label className="flex items-center gap-2 text-sm sm:col-span-2"><input type="checkbox" name="is_current" /> This is the current tenure</label>
          <div><button className={btnSolid}>Create tenure</button></div>
        </form>
      ) : tenure && !boss && !tenure.is_current ? (
        <div className={`${card} p-6 text-sm`}>
          <p className="font-serif text-2xl">Tenure {tenure.label}</p>
          <p className="mt-1 text-ink/55"><i className="bi bi-lock" /> A past tenure. Only the President can edit it.</p>
          <ul className="mt-4 divide-y divide-ink/10">
            {tenure.members.map((m) => <li key={m.id} className="py-2"><b className="font-medium">{m.name}</b> <span className="text-ink/55">· {m.role}</span></li>)}
          </ul>
        </div>
      ) : tenure ? (
        <TenureEditor boss={boss} key={tenure.id} tenure={tenure} reload={load} onDeleted={() => setSelected(null)} />
      ) : (
        <Empty icon="bi-people">Select a tenure, or create one.</Empty>
      )}
    </Split>
  );
}

function TenureEditor({ tenure, reload, onDeleted, boss }) {
  const run = useRun();
  const save = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    run(async () => { await api(`/api/tenures/${tenure.id}`, { method: "PUT", body: tenureBody(f) }); await reload(); });
  };
  const remove = () => {
    if (!confirm(`Delete tenure ${tenure.label} and all ${tenure.members.length} members?`)) return;
    run(async () => { await api(`/api/tenures/${tenure.id}`, { method: "DELETE" }); onDeleted(); await reload(); }, "Tenure deleted.");
  };
  const addMember = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    run(async () => {
      await api(`/api/tenures/${tenure.id}/members`, { method: "POST", body: memberBody(f) });
      e.target.reset();
      await reload();
    }, "Member added.");
  };

  return (
    <div className="space-y-6">
      <form onSubmit={save} className={`${card} flex flex-wrap items-end gap-4 p-5`}>
        <label className={label}>Label (B.S.)<input name="label" defaultValue={tenure.label} required pattern="\d{3}/\d{3}" className={`mt-1 w-32 ${input}`} /></label>
        <label className={label}>AD<input name="ad" defaultValue={tenure.ad} className={`mt-1 w-32 ${input}`} /></label>
        <label className="flex items-center gap-2 pb-2 text-sm"><input type="checkbox" name="is_current" defaultChecked={tenure.is_current} disabled={!boss} /> Current tenure</label>
        {!boss && <input type="hidden" name="is_current" value="on" />}
        <button className={btnSolid}>Save tenure</button>
        {boss && <button type="button" className={`${btnDanger} ml-auto`} onClick={remove}><i className="bi bi-trash" /> Delete tenure</button>}
      </form>

      <section className={card}>
        <div className="px-5 py-4 border-b border-ink/10">
          <h2 className="font-medium">Members ({tenure.members.length})</h2>
          <p className="text-xs text-ink/50">Leaders show as large cards on the site. Lower order comes first. Click a photo to upload.</p>
        </div>
        {tenure.members.map((m) => <MemberRow key={m.id} member={m} reload={reload} />)}
        <form onSubmit={addMember} className="grid items-center gap-3 p-5 bg-paper/40 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_6rem_5rem_auto_auto]">
          <input name="name" required placeholder="Name" className={input} />
          <input name="role" required placeholder="Role" className={input} />
          <input name="batch" placeholder="Batch" className={input} />
          <input name="sort_order" type="number" placeholder="Order" className={input} />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="is_leader" /> Leader</label>
          <button className={btnSolid}><i className="bi bi-person-plus" /> Add</button>
        </form>
      </section>
    </div>
  );
}

function MemberRow({ member: m, reload }) {
  const run = useRun();
  const save = (e) => {
    e.preventDefault();
    run(async () => { await api(`/api/members/${m.id}`, { method: "PUT", body: memberBody(new FormData(e.target)) }); await reload(); });
  };
  const upload = (e) => {
    const file = e.target.files[0];
    if (file) run(async () => { await api(`/api/members/${m.id}/photo`, { method: "POST", form: fileForm(file) }); await reload(); }, "Photo uploaded.");
  };
  const remove = () => {
    if (confirm(`Remove ${m.name}?`)) run(async () => { await api(`/api/members/${m.id}`, { method: "DELETE" }); await reload(); }, "Member removed.");
  };

  return (
    <form onSubmit={save} className="grid items-center gap-3 px-5 py-3 border-b border-ink/10 sm:grid-cols-2 lg:grid-cols-[3.5rem_1fr_1fr_6rem_5rem_auto_auto_auto]">
      <label className="relative block overflow-hidden border cursor-pointer w-14 h-14 border-ink/15 bg-paper group" title="Upload photo">
        {m.photo ? <img src={mediaUrl(m.photo)} alt="" className="object-cover w-full h-full" /> : <i className="absolute inset-0 grid text-2xl place-items-center bi bi-person text-ink/30" />}
        <span className="absolute inset-0 grid text-white transition opacity-0 place-items-center bg-ink/60 group-hover:opacity-100"><i className="bi bi-upload" /></span>
        <input type="file" accept="image/*" onChange={upload} className="sr-only" />
      </label>
      <input name="name" defaultValue={m.name} required className={input} aria-label="Name" />
      <input name="role" defaultValue={m.role} required className={input} aria-label="Role" />
      <input name="batch" defaultValue={m.batch} placeholder="Batch" className={input} aria-label="Batch" />
      <input name="sort_order" type="number" defaultValue={m.sort_order} className={input} aria-label="Order" />
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="is_leader" defaultChecked={m.is_leader} /> Leader</label>
      <button className={btn}>Save</button>
      <button type="button" className={btnDanger} onClick={remove} aria-label={`Remove ${m.name}`}><i className="bi bi-trash" /></button>
    </form>
  );
}
