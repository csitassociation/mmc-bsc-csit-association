"use client";
/* eslint-disable @next/next/no-img-element -- CMS uploads are already resized server-side */

// The signed-in user's own profile and password.
import { useState } from "react";
import { mediaUrl } from "@/lib/api";
import { TOKEN, api, btn, btnDanger, btnSolid, card, fileForm, input, label, positionName, useMe, useRun } from "./kit";

const setMe = (me) => window.dispatchEvent(new CustomEvent("csit-me", { detail: me }));

const ABILITIES = {
  site: "Edit site text, navigation and the committee",
  users: "Manage user accounts",
  notices: "Post notices",
  media: "Manage events and the gallery",
  "blog.moderate": "Review, publish and edit everyone's blog posts",
  "blog.write": "Write blog posts",
};

export default function Account() {
  const me = useMe();
  const run = useRun();
  const [form, setForm] = useState({ current: "", new: "", repeat: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    run(async () => {
      if (form.new !== form.repeat) throw new Error("The new passwords don't match.");
      const { token } = await api("/api/auth/password", { method: "POST", body: { current: form.current, new: form.new } });
      localStorage.setItem(TOKEN, token); // the old token stops working after a password change
      setForm({ current: "", new: "", repeat: "" });
    }, "Password changed. Other devices are signed out.");
  };

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <PublicProfile />
      <section className={`${card} p-6`}>
        <p className="font-serif text-3xl">{me.full_name || me.username}</p>
        <p className="mt-1 text-sm text-ink/60">@{me.username} · {positionName(me)}{me.batch && ` · Batch ${me.batch}`}</p>
        {(me.email || me.phone) && <p className="mt-1 text-sm text-ink/60">{[me.email, me.phone].filter(Boolean).join(" · ")}</p>}
        <p className="mt-6 mb-2 text-sm font-medium">You can</p>
        <ul className="space-y-1.5 text-sm text-ink/70">
          {Object.entries(ABILITIES).filter(([k]) => me.permissions.includes(k)).map(([k, text]) => (
            <li key={k}><i className="mr-2 bi bi-check2 text-leaf" />{text}</li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-ink/50">Your name, position and batch are managed by the association. Contact the president to change them.</p>
      </section>

      <form onSubmit={submit} className={`${card} p-6 space-y-4`}>
        <p className="font-medium">Change password</p>
        <label className={label}>Current password<input type="password" value={form.current} onChange={set("current")} required autoComplete="current-password" className={`mt-1 ${input}`} /></label>
        <label className={label}>New password <span className="font-normal text-ink/40">· at least 10 characters</span><input type="password" value={form.new} onChange={set("new")} required minLength={10} autoComplete="new-password" className={`mt-1 ${input}`} /></label>
        <label className={label}>Repeat new password<input type="password" value={form.repeat} onChange={set("repeat")} required minLength={10} autoComplete="new-password" className={`mt-1 ${input}`} /></label>
        <button className={btnSolid}><i className="bi bi-key" /> Change password</button>
      </form>
    </div>
  );
}

// Cover photo, profile picture and bio, shown on the public /people/<username> page.
function PublicProfile() {
  const me = useMe();
  const run = useRun();
  const [bio, setBio] = useState(me.bio ?? "");

  const upload = (kind) => (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (file) run(async () => setMe(await api(`/api/auth/me/${kind}`, { method: "POST", form: fileForm(file) })), kind === "avatar" ? "Profile picture updated." : "Cover photo updated.");
  };
  const remove = (kind) => run(async () => setMe(await api(`/api/auth/me/${kind}`, { method: "DELETE" })), "Removed.");
  const saveBio = (e) => {
    e.preventDefault();
    run(async () => setMe(await api("/api/auth/me/profile", { method: "PUT", body: { bio } })), "Bio saved.");
  };
  const name = me.full_name || me.username;

  return (
    <section className={`${card} overflow-hidden xl:col-span-2`}>
      <div className="relative h-44 md:h-56 bg-ink">
        {me.cover ? <img src={mediaUrl(me.cover)} alt="" className="object-cover w-full h-full" /> : <div className="absolute inset-0 opacity-40 blueprint" />}
        <div className="absolute flex gap-2 top-3 right-3">
          <label className={`${btn} cursor-pointer`}>
            <i className="bi bi-image" /> {me.cover ? "Change cover" : "Add cover photo"}
            <input type="file" accept="image/*" onChange={upload("cover")} className="sr-only" />
          </label>
          {me.cover && <button type="button" className={btnDanger} onClick={() => remove("cover")} aria-label="Remove cover photo"><i className="bi bi-x-lg" /></button>}
        </div>
      </div>

      <div className="flex flex-col gap-6 px-6 pb-6 md:flex-row md:items-end">
        <div className="relative -mt-16 shrink-0">
          <div className="w-32 h-32 overflow-hidden border-4 border-white shadow round bg-paper">
            {me.avatar ? <img src={mediaUrl(me.avatar)} alt="" className="object-cover w-full h-full round" /> : <span className="grid w-full h-full font-serif text-5xl place-items-center text-ink/40">{name[0].toUpperCase()}</span>}
          </div>
          <label title="Change profile picture" className="absolute bottom-1 right-1 grid w-9 h-9 text-white cursor-pointer round place-items-center bg-leaf hover:bg-ink">
            <i className="bi bi-camera" /><span className="sr-only">Change profile picture</span>
            <input type="file" accept="image/*" onChange={upload("avatar")} className="sr-only" />
          </label>
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-serif text-2xl">{name}</p>
          <a href={`/people/${me.username}`} target="_blank" rel="noreferrer" className="text-sm text-leaf hover:underline">
            View your public profile <i className="bi bi-box-arrow-up-right" />
          </a>
          {me.avatar && <button type="button" onClick={() => remove("avatar")} className="ml-4 text-xs underline text-ink/50 hover:text-red-700">Remove picture</button>}
        </div>
      </div>

      <form onSubmit={saveBio} className="px-6 pb-6 space-y-3">
        <label className={label}>
          Bio <span className="font-normal text-ink/40">· shown on your profile ({bio.length}/400)</span>
          <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3} maxLength={400} placeholder="A line or two about you" className={`mt-1 ${input}`} />
        </label>
        <button className={btnSolid} disabled={bio === (me.bio ?? "")}>Save bio</button>
      </form>
    </section>
  );
}
