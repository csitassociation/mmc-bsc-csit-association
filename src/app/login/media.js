"use client";
/* eslint-disable @next/next/no-img-element -- CMS uploads are already resized server-side */

import { useEffect, useState } from "react";
import { mediaUrl } from "@/lib/api";
import { Empty, ListItem, Loading, Split, api, btn, btnDanger, btnSolid, card, input, label, useRun } from "./kit";

// ------------------------------------------------------------------ events

export function Events() {
  const [events, setEvents] = useState(null);
  const [selected, setSelected] = useState(null);
  const load = () => api("/api/events").then(setEvents);
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!events) return <Loading />;
  const summary = events.find((e) => e.id === selected);

  return (
    <Split
      list={
        <>
          <div className="p-3 border-b border-ink/10">
            <button type="button" onClick={() => setSelected("new")} className={`w-full ${selected === "new" ? btnSolid : btn}`}><i className="bi bi-plus-lg" /> New event</button>
          </div>
          {events.length === 0 && <p className="p-4 text-sm text-ink/50">No events yet.</p>}
          {events.map((e) => (
            <ListItem key={e.id} active={e.id === selected} onClick={() => setSelected(e.id)} title={e.title} meta={`${e.date || "No date"} · ${e.photo_count} photos`} />
          ))}
        </>
      }
    >
      {selected === "new" ? (
        <EventForm onSaved={async (e) => { await load(); setSelected(e.id); }} />
      ) : summary ? (
        <EventEditor key={summary.id} slug={summary.slug} reloadList={load} onDeleted={() => setSelected(null)} />
      ) : (
        <Empty icon="bi-calendar-event">Select an event, or create one.</Empty>
      )}
    </Split>
  );
}

function EventForm({ event, onSaved }) {
  const run = useRun();
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = { title: f.get("title"), date: f.get("date") || null, location: f.get("location"), description: f.get("description") };
    run(async () => {
      const saved = await api(event ? `/api/events/${event.id}` : "/api/events", { method: event ? "PUT" : "POST", body });
      await onSaved(saved);
    }, event ? "Event saved." : "Event created.");
  };
  return (
    <form onSubmit={submit} className={`${card} grid gap-4 p-6 md:grid-cols-3`}>
      {!event && <h2 className="font-serif text-2xl md:col-span-3">New event</h2>}
      <label className={`${label} md:col-span-3`}>Title<input name="title" required defaultValue={event?.title} className={`mt-1 ${input}`} /></label>
      <label className={label}>Date<input name="date" type="date" defaultValue={event?.date ?? ""} className={`mt-1 ${input}`} /></label>
      <label className={`${label} md:col-span-2`}>Location<input name="location" defaultValue={event?.location} className={`mt-1 ${input}`} /></label>
      <label className={`${label} md:col-span-3`}>
        Description (blank line = new paragraph)
        <textarea name="description" rows={8} defaultValue={event?.description} className={`mt-1 ${input}`} />
      </label>
      <div><button className={btnSolid}>{event ? "Save event" : "Create event"}</button></div>
    </form>
  );
}

function EventEditor({ slug, reloadList, onDeleted }) {
  const [event, setEvent] = useState(null);
  const run = useRun();
  const load = (s = slug) => api(`/api/events/${s}`).then(setEvent);
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (!event) return <Loading />;

  const remove = () => {
    if (!confirm(`Delete "${event.title}"? Its photos stay in the gallery without an event.`)) return;
    run(async () => { await api(`/api/events/${event.id}`, { method: "DELETE" }); onDeleted(); await reloadList(); }, "Event deleted.");
  };
  const refresh = async () => { await load(); await reloadList(); };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <a href={`/events/${event.slug}`} target="_blank" rel="noreferrer" className="text-sm text-leaf hover:underline">View /events/{event.slug} <i className="bi bi-box-arrow-up-right" /></a>
        <button type="button" className={btnDanger} onClick={remove}><i className="bi bi-trash" /> Delete event</button>
      </div>
      <EventForm event={event} onSaved={async (saved) => { await load(saved.slug); await reloadList(); }} />
      <Uploader eventId={event.id} defaultYear={event.date?.slice(0, 4)} onDone={refresh} />
      <PhotoList photos={event.photos} reload={refresh} />
    </div>
  );
}

// ------------------------------------------------------------------ gallery

export function Gallery() {
  const [photos, setPhotos] = useState(null);
  const [events, setEvents] = useState([]);
  const [years, setYears] = useState([]);
  const [year, setYear] = useState("");
  const load = () =>
    Promise.all([
      api(`/api/gallery${year ? `?year=${year}` : ""}`).then(setPhotos),
      api("/api/events").then(setEvents),
      api("/api/gallery/years").then(setYears),
    ]);
  useEffect(() => { load(); }, [year]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="space-y-6">
      <Uploader events={events} onDone={load} />
      <div className="flex flex-wrap gap-2">
        {["", ...years].map((y) => (
          <button key={y || "all"} type="button" onClick={() => setYear(y)} className={`${String(y) === String(year) ? btnSolid : btn} py-1.5`}>
            {y || "All years"}
          </button>
        ))}
      </div>
      {photos ? <PhotoList photos={photos} events={events} reload={load} /> : <Loading />}
    </div>
  );
}

function Uploader({ eventId, events, defaultYear, onDone }) {
  const run = useRun();
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const form = new FormData();
    for (const file of f.getAll("files")) form.append("files", file);
    if (f.get("year")) form.append("year", f.get("year"));
    const ev = eventId ?? f.get("event_id");
    if (ev) form.append("event_id", ev);
    form.append("caption", f.get("caption") || "");
    run(async () => {
      await api("/api/photos", { method: "POST", form });
      e.target.reset();
      await onDone();
    }, "Photos uploaded.");
  };
  return (
    <form onSubmit={submit} className="grid items-end gap-3 p-5 bg-white border border-dashed border-ink/30 md:grid-cols-[1.4fr_6rem_1fr_1fr_auto]">
      <label className={label}><i className="bi bi-cloud-upload" /> Photos (JPEG/PNG/WebP, max 15 MB each)<input name="files" type="file" accept="image/*" multiple required className={`mt-1 ${input}`} /></label>
      <label className={label}>Year<input name="year" type="number" min="1990" max="2200" placeholder={defaultYear || "auto"} defaultValue={defaultYear} className={`mt-1 ${input}`} /></label>
      {events ? (
        <label className={label}>Event
          <select name="event_id" className={`mt-1 ${input}`} defaultValue="">
            <option value="">No event</option>
            {events.map((ev) => <option key={ev.id} value={ev.id}>{ev.title}</option>)}
          </select>
        </label>
      ) : <span />}
      <label className={label}>Caption<input name="caption" maxLength={300} className={`mt-1 ${input}`} /></label>
      <button className={btnSolid}>Upload</button>
    </form>
  );
}

function PhotoList({ photos, events, reload }) {
  if (photos.length === 0) return <Empty icon="bi-images">No photos yet.</Empty>;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {photos.map((p) => <PhotoCard key={p.id} photo={p} events={events} reload={reload} />)}
    </div>
  );
}

function PhotoCard({ photo: p, events, reload }) {
  const run = useRun();
  const save = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = { caption: f.get("caption"), year: Number(f.get("year")), sort_order: Number(f.get("sort_order") || 0) };
    if (events) body.event_id = f.get("event_id") ? Number(f.get("event_id")) : null;
    run(async () => { await api(`/api/photos/${p.id}`, { method: "PATCH", body }); await reload(); });
  };
  const remove = () => {
    if (confirm("Delete this photo permanently?")) run(async () => { await api(`/api/photos/${p.id}`, { method: "DELETE" }); await reload(); }, "Photo deleted.");
  };
  return (
    <form onSubmit={save} className={`${card} flex flex-col`}>
      <a href={mediaUrl(p.path)} target="_blank" rel="noreferrer" className="block aspect-[4/3] overflow-hidden bg-ink/5">
        <img src={mediaUrl(p.thumb)} alt={p.caption} loading="lazy" className="object-cover w-full h-full" />
      </a>
      <div className="grid grid-cols-2 gap-2 p-3">
        <input name="caption" defaultValue={p.caption} placeholder="Caption" maxLength={300} className={`col-span-2 ${input}`} aria-label="Caption" />
        <input name="year" type="number" defaultValue={p.year} min="1990" max="2200" required className={input} aria-label="Year" />
        <input name="sort_order" type="number" defaultValue={p.sort_order} className={input} aria-label="Order" title="Order" />
        {events && (
          <select name="event_id" defaultValue={p.event_id ?? ""} className={`col-span-2 ${input}`} aria-label="Event">
            <option value="">No event</option>
            {events.map((ev) => <option key={ev.id} value={ev.id}>{ev.title}</option>)}
          </select>
        )}
        <button className={btn}>Save</button>
        <button type="button" className={btnDanger} onClick={remove}><i className="bi bi-trash" /> Delete</button>
      </div>
    </form>
  );
}
