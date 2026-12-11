"use client";

// Shared pieces of the admin: API client, action runner with toast, styles.
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { API_URL } from "@/lib/api";

export const TOKEN = "csit-admin-token";

export async function api(path, { method = "GET", body, form } = {}) {
  const headers = {};
  const token = localStorage.getItem(TOKEN);
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: form ?? (body !== undefined ? JSON.stringify(body) : undefined),
  });
  if (res.status === 401) {
    localStorage.removeItem(TOKEN);
    window.dispatchEvent(new Event("csit-logout"));
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const detail = Array.isArray(err.detail) ? err.detail.map((d) => `${d.loc?.at(-1) ?? ""}: ${d.msg}`).join(", ") : err.detail;
    throw new Error(detail || `${res.status} ${res.statusText}`);
  }
  return res.status === 204 ? null : res.json();
}

export const fileForm = (file, name = "file") => {
  const form = new FormData();
  form.append(name, file);
  return form;
};

// ------------------------------------------------------------------ signed-in user

export const MeContext = createContext(null);
/** The signed-in user: { username, full_name, role, position, permissions: [...] }. */
export const useMe = () => useContext(MeContext);
export const useCan = (permission) => useMe()?.permissions.includes(permission) ?? false;

export const POSITIONS = [
  ["president", "President"],
  ["vice_president", "Vice President"],
  ["secretary", "Secretary"],
  ["treasurer", "Treasurer"],
  ["executive_member", "Executive Member"],
  ["general_member", "General Member"],
];
export const positionName = (u) => (u.kind === "teacher" ? "Teacher" : u.kind === "system" ? "System account" : POSITIONS.find(([k]) => k === u.position)?.[1] ?? "General Member");

// ------------------------------------------------------------------ actions + toast

const RunContext = createContext(null);

/** run(fn, okMessage): runs an async action and reports the result in a toast. */
export const useRun = () => useContext(RunContext);

export function RunProvider({ children }) {
  const [toast, setToast] = useState(null);
  const run = useCallback(async (fn, ok = "Saved.") => {
    setToast({ busy: true });
    try {
      const result = await fn();
      setToast({ msg: ok });
      return result;
    } catch (e) {
      setToast({ error: e.message });
    }
  }, []);

  useEffect(() => {
    if (!toast?.msg) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <RunContext.Provider value={run}>
      {children}
      {toast && (
        <div role={toast.error ? "alert" : "status"} className={`fixed z-50 flex items-start gap-3 px-5 py-3 text-sm shadow-xl bottom-6 right-6 max-w-sm border ${toast.error ? "bg-red-50 text-red-800 border-red-700/30" : "bg-white text-ink border-ink/15"}`}>
          <i className={`bi ${toast.busy ? "bi-hourglass-split" : toast.error ? "bi-exclamation-triangle" : "bi-check-circle text-leaf"}`} />
          <span className="flex-1">
            {toast.busy ? "Working…" : toast.error || toast.msg}
            {toast.msg && <span className="block text-xs text-ink/50">The public site updates within 30 seconds.</span>}
          </span>
          {!toast.busy && <button type="button" onClick={() => setToast(null)} aria-label="Dismiss"><i className="bi bi-x" /></button>}
        </div>
      )}
    </RunContext.Provider>
  );
}

// ------------------------------------------------------------------ styles + small components

export const input = "w-full px-3 py-2 text-sm border border-ink/20 bg-white focus:outline-none focus:border-leaf focus:ring-1 focus:ring-leaf/30";
export const btn = "inline-flex items-center justify-center gap-2 px-4 py-2 text-sm border border-ink/25 bg-white hover:border-ink transition disabled:opacity-40";
export const btnSolid = "inline-flex items-center justify-center gap-2 px-4 py-2 text-sm bg-ink text-white border border-ink hover:bg-leaf hover:border-leaf transition disabled:opacity-40";
export const btnDanger = "inline-flex items-center justify-center gap-2 px-4 py-2 text-sm border border-red-700/30 bg-white text-red-800 hover:bg-red-700 hover:text-white transition";
export const card = "border border-ink/10 bg-white";
export const label = "block text-xs font-medium text-ink/60";

export const Loading = () => <p className="text-sm text-ink/50">Loading…</p>;

export function Empty({ icon = "bi-inbox", children }) {
  return (
    <div className="grid py-16 text-center border border-dashed place-items-center border-ink/20 text-ink/50">
      <i className={`text-3xl bi ${icon}`} />
      <div className="mt-3 text-sm">{children}</div>
    </div>
  );
}

/** Two-pane list/detail layout used by most sections. */
export function Split({ list, children }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[20rem_1fr]">
      <div className={`${card} self-start overflow-hidden`}>{list}</div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function ListItem({ active, onClick, title, meta, badge }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`block w-full px-4 py-3 text-left border-b border-ink/10 last:border-0 transition ${active ? "bg-ink text-white" : "hover:bg-paper/60"}`}
    >
      <span className="flex items-start justify-between gap-2">
        <span className="font-medium leading-snug">{title}</span>
        {badge}
      </span>
      {meta && <span className={`block mt-0.5 text-xs ${active ? "text-white/60" : "text-ink/50"}`}>{meta}</span>}
    </button>
  );
}

export function Badge({ tone = "muted", children }) {
  const tones = { green: "bg-leaf/10 text-leaf", amber: "bg-amber-100 text-amber-800", muted: "bg-ink/5 text-ink/60" };
  return <span className={`shrink-0 px-2 py-0.5 text-[10px] uppercase tracking-wider ${tones[tone]}`}>{children}</span>;
}
