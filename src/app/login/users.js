"use client";

// Accounts: students (by committee position), teachers. Superadmins only.
import { useEffect, useState } from "react";
import { Badge, Empty, ListItem, Loading, POSITIONS, Split, api, btn, btnDanger, btnSolid, card, input, label, positionName, useMe, useRun } from "./kit";

const blank = { username: "", full_name: "", email: "", phone: "", kind: "student", position: "general_member", batch: "", is_active: true, password: "" };

const TEMPLATE = [
  { username: "ram.sharma", full_name: "Ram Sharma", email: "ram@example.com", phone: "+977 9841234567", kind: "student", batch: "2080" },
  { username: "gita.rai", full_name: "Gita Rai", kind: "student", batch: "2079", position: "executive_member" },
  { username: "hari.koirala", full_name: "Hari Koirala", kind: "teacher", password: "optional-own-password" },
];

const ROLE_TONE = { superadmin: "green", admin: "green", teacher: "muted", student: "muted" };

export default function Users() {
  const [users, setUsers] = useState(null);
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");
  const [credentials, setCredentials] = useState(null); // passwords to hand out, shown once
  const run = useRun();
  const load = () => api("/api/users").then(setUsers);
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (!users) return <Loading />;

  const groups = {
    all: () => true,
    committee: (u) => u.role === "superadmin" || u.role === "admin",
    student: (u) => u.kind === "student",
    teacher: (u) => u.kind === "teacher",
    disabled: (u) => !u.is_active,
  };
  const q = query.trim().toLowerCase();
  const shown = users.filter((u) => groups[group](u) && (!q || `${u.full_name} ${u.username} ${u.email} ${u.phone} ${u.batch}`.toLowerCase().includes(q)));

  const importFile = (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    run(async () => {
      let rows;
      try {
        rows = JSON.parse(await file.text());
      } catch {
        throw new Error("That file is not valid JSON.");
      }
      if (!Array.isArray(rows)) rows = rows?.users;
      if (!Array.isArray(rows) || rows.length === 0) throw new Error('The file must contain a list of users: [ { "username": …, "full_name": … }, … ]');
      const result = await api("/api/users/bulk", { method: "POST", body: rows });
      setCredentials(result.passwords);
      await load();
    }, "Users imported.");
  };

  return (
    <div className="space-y-6">
      <div className={`${card} flex flex-wrap items-center gap-3 p-4`}>
        <div className="mr-auto text-sm">
          <p className="font-medium">Bulk import</p>
          <p className="text-ink/55">Upload a JSON list of students and teachers. If any username is taken, nobody is created.</p>
        </div>
        <button type="button" className={btn} onClick={() => download("users-template.json", JSON.stringify(TEMPLATE, null, 2), "application/json")}>
          <i className="bi bi-filetype-json" /> Template
        </button>
        <label className={`${btnSolid} cursor-pointer`}>
          <i className="bi bi-upload" /> Import JSON
          <input type="file" accept=".json,application/json" onChange={importFile} className="sr-only" />
        </label>
      </div>

      {credentials && <Credentials rows={credentials} onClose={() => setCredentials(null)} />}

      <Split
        list={
          <>
            <div className="p-3 space-y-3 border-b border-ink/10">
              <button type="button" onClick={() => setSelected("new")} className={`w-full ${selected === "new" ? btnSolid : btn}`}><i className="bi bi-person-plus" /> New user</button>
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, username, phone, batch…" className={input} />
              <select value={group} onChange={(e) => setGroup(e.target.value)} className={input} aria-label="Show">
                {Object.keys(groups).map((g) => (
                  <option key={g} value={g}>{g === "all" ? "Everyone" : g[0].toUpperCase() + g.slice(1) + (g === "student" || g === "teacher" ? "s" : "")} ({users.filter(groups[g]).length})</option>
                ))}
              </select>
            </div>
            <div className="max-h-[60vh] overflow-y-auto">
              {shown.length === 0 && <p className="p-4 text-sm text-ink/50">Nobody here.</p>}
              {shown.map((u) => (
                <ListItem
                  key={u.id}
                  active={u.id === selected}
                  onClick={() => setSelected(u.id)}
                  title={u.full_name || u.username}
                  meta={[`@${u.username}`, positionName(u), u.batch && `Batch ${u.batch}`].filter(Boolean).join(" · ")}
                  badge={!u.is_active ? <Badge tone="amber">Disabled</Badge> : u.role !== "student" && u.role !== "teacher" && <Badge tone={ROLE_TONE[u.role]}>{u.role}</Badge>}
                />
              ))}
            </div>
          </>
        }
      >
        {selected === "new" ? (
          <UserForm key="new" user={blank} onSaved={async ({ user, password }) => { await load(); setSelected(user.id); if (password) setCredentials([{ username: user.username, password }]); }} />
        ) : selected && users.find((u) => u.id === selected) ? (
          <UserForm
            key={selected}
            user={users.find((u) => u.id === selected)}
            onSaved={load}
            onPassword={(c) => setCredentials([c])}
            onDeleted={async () => { setSelected(null); await load(); }}
          />
        ) : (
          <Empty icon="bi-people">Select a person, add one, or import a JSON file.</Empty>
        )}
      </Split>
    </div>
  );
}

function UserForm({ user, onSaved, onPassword, onDeleted }) {
  const run = useRun();
  const me = useMe();
  const [form, setForm] = useState({ ...blank, ...user, email: user.email ?? "", phone: user.phone ?? "", batch: user.batch ?? "", position: user.position ?? "general_member", password: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  const isNew = !user.id;
  const isSelf = user.id === me.id;

  if (user.kind === "system") {
    return (
      <div className={`${card} p-6 text-sm text-ink/65`}>
        <p className="font-serif text-2xl text-ink">{user.username}</p>
        <p className="mt-2">A system account with every permission, made with <code>python -m app.cli create-superadmin</code>. Manage it from the command line.</p>
      </div>
    );
  }

  const submit = (e) => {
    e.preventDefault();
    const { password, ...rest } = form;
    const body = { ...rest, position: form.kind === "teacher" ? null : form.position };
    run(async () => {
      if (isNew) await onSaved(await api("/api/users", { method: "POST", body: { ...body, password: password || null } }));
      else { await api(`/api/users/${user.id}`, { method: "PUT", body }); await onSaved(); }
    }, isNew ? "User created." : "User saved.");
  };
  const resetPassword = () => {
    if (confirm(`Give ${user.full_name || user.username} a new password? They are signed out everywhere.`))
      run(async () => onPassword(await api(`/api/users/${user.id}/password`, { method: "POST" })), "New password generated.");
  };
  const remove = () => {
    if (confirm(`Delete ${user.full_name || user.username}'s account? Their blog posts stay.`))
      run(async () => { await api(`/api/users/${user.id}`, { method: "DELETE" }); await onDeleted(); }, "User deleted.");
  };

  return (
    <form onSubmit={submit} className={`${card} p-6 space-y-5`}>
      <div className="flex flex-wrap items-center gap-3">
        <p className="mr-auto font-serif text-2xl">{isNew ? "New user" : user.full_name || user.username}</p>
        {!isNew && <Badge tone={ROLE_TONE[user.role]}>{user.role}</Badge>}
        {isSelf && <Badge>You</Badge>}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className={label}>Full name<input value={form.full_name} onChange={set("full_name")} required maxLength={120} className={`mt-1 ${input}`} /></label>
        <label className={label}>
          Username <span className="font-normal text-ink/40">· letters, numbers, . _ -</span>
          <input value={form.username} onChange={set("username")} required pattern="[A-Za-z0-9._\-]{3,64}" className={`mt-1 ${input}`} />
        </label>
        <label className={label}>Email<input type="email" value={form.email} onChange={set("email")} maxLength={200} className={`mt-1 ${input}`} /></label>
        <label className={label}>Phone<input type="tel" value={form.phone} onChange={set("phone")} maxLength={30} pattern="[0-9+()\- ]*" placeholder="+977 98XXXXXXXX" className={`mt-1 ${input}`} /></label>
        <label className={label}>Batch<input value={form.batch} onChange={set("batch")} maxLength={10} placeholder="2080" className={`mt-1 ${input}`} /></label>
        <label className={label}>
          Type
          <select value={form.kind} onChange={set("kind")} className={`mt-1 ${input}`}>
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
          </select>
        </label>
        {form.kind === "student" && (
          <label className={label}>
            Position
            <select value={form.position} onChange={set("position")} className={`mt-1 ${input}`}>
              {POSITIONS.map(([k, name]) => <option key={k} value={k}>{name}</option>)}
            </select>
          </label>
        )}
        {isNew && (
          <label className={label}>
            Password <span className="font-normal text-ink/40">· leave empty to generate one</span>
            <input type="text" value={form.password} onChange={set("password")} minLength={10} autoComplete="new-password" className={`mt-1 ${input}`} />
          </label>
        )}
      </div>

      <p className="text-xs leading-relaxed text-ink/55">
        <b>President</b>: superadmin, everything. <b>Vice President</b>, <b>Secretary</b>: notices, events, gallery, review blogs.{" "}
        <b>Treasurer</b>, <b>Executive Member</b>: events, gallery, review blogs. <b>General Members</b> and <b>teachers</b>: write blog posts for review.
      </p>

      {!isNew && (
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.is_active} onChange={set("is_active")} disabled={isSelf} /> Active (can sign in)
        </label>
      )}

      <div className="flex flex-wrap gap-2 pt-2 border-t border-ink/10">
        <button className={btnSolid}><i className="bi bi-check2" /> {isNew ? "Create user" : "Save"}</button>
        {!isNew && <button type="button" className={btn} onClick={resetPassword}><i className="bi bi-key" /> Reset password</button>}
        {!isNew && !isSelf && <button type="button" className={`${btnDanger} ml-auto`} onClick={remove}><i className="bi bi-trash" /> Delete</button>}
      </div>
    </form>
  );
}

/** Generated passwords: shown once, so offer a CSV to hand them out. */
function Credentials({ rows, onClose }) {
  if (rows.length === 0)
    return (
      <div className={`${card} flex items-center gap-3 p-4 text-sm`}>
        <i className="bi bi-check-circle text-leaf" /> Everyone in the file had their own password set.
        <button type="button" className={`${btn} ml-auto`} onClick={onClose}>Close</button>
      </div>
    );
  const csv = "username,password\n" + rows.map((r) => `${r.username},${r.password}`).join("\n");
  return (
    <div className="p-5 space-y-4 border bg-amber-50 border-amber-300">
      <div className="flex flex-wrap items-center gap-3">
        <p className="mr-auto text-sm text-amber-900">
          <i className="mr-2 bi bi-shield-lock" />
          <b>Copy these passwords now.</b> They are not shown again. Ask people to change theirs after signing in.
        </p>
        <button type="button" className={btnSolid} onClick={() => download("passwords.csv", csv, "text/csv")}><i className="bi bi-download" /> Download CSV</button>
        <button type="button" className={btn} onClick={onClose}>Done</button>
      </div>
      <div className="overflow-auto bg-white border max-h-64 border-amber-200">
        <table className="w-full font-mono text-sm">
          <tbody>
            {rows.map((r) => (
              <tr key={r.username} className="border-b border-amber-100 last:border-0">
                <td className="px-4 py-1.5">{r.username}</td>
                <td className="px-4 py-1.5 select-all">{r.password}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  a.click();
  URL.revokeObjectURL(url);
}
