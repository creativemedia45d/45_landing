/**
 * Small personalisation helpers for the Selected Work pages: remembers the
 * projects a visitor opened and their last work filter, in their own browser
 * only. Nothing is stored if the visitor declined cookies in the banner.
 */
import { useMemo, useSyncExternalStore } from "react";

const RECENT_KEY = "45-recent-projects";
const CHANGE_EVENT = "45-recent-projects-change";
const FILTER_KEY = "45-work-filter";
const CONSENT_KEY = "45d_cookie_consent";
const MAX_RECENT = 4;

function storage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    const store = window.localStorage;
    if (store.getItem(CONSENT_KEY) === "declined") {
      store.removeItem(RECENT_KEY);
      store.removeItem(FILTER_KEY);
      return null;
    }
    return store;
  } catch {
    return null;
  }
}

export function getRecentProjects(): string[] {
  const store = storage();
  if (!store) return [];
  try {
    const parsed = JSON.parse(store.getItem(RECENT_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export function addRecentProject(id: string) {
  const store = storage();
  if (!store) return;
  try {
    const next = [id, ...getRecentProjects().filter((v) => v !== id)].slice(0, MAX_RECENT);
    store.setItem(RECENT_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Storage full or blocked: the feature simply stays off.
  }
}

export function clearRecentProjects() {
  storage()?.removeItem(RECENT_KEY);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribeRecent(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

/** Recently viewed project ids, kept in sync across tabs; empty during server render. */
export function useRecentProjects(): string[] {
  const raw = useSyncExternalStore(
    subscribeRecent,
    () => JSON.stringify(getRecentProjects()),
    () => "[]"
  );
  return useMemo(() => JSON.parse(raw) as string[], [raw]);
}

export function getSavedWorkFilter(): string | null {
  return storage()?.getItem(FILTER_KEY) ?? null;
}

export function saveWorkFilter(value: string) {
  try {
    storage()?.setItem(FILTER_KEY, value);
  } catch {
    // ignore
  }
}
