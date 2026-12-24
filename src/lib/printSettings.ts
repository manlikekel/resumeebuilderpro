import { useSyncExternalStore } from "react";

const KEY_X = "resume-print-margin-x-mm";
const KEY_Y = "resume-print-margin-y-mm";
const LEGACY_KEY = "resume-print-margin-mm";
const DEFAULT = 0;
const MAX = 25;
const listeners = new Set<() => void>();

type Margins = { x: number; y: number };
let value: Margins = load();

function clamp(n: number) {
  return Math.max(0, Math.min(MAX, Math.round(n)));
}

function readKey(key: string, fallback: number): number {
  if (typeof window === "undefined") return fallback;
  const raw = window.localStorage.getItem(key);
  if (raw == null) return fallback;
  const n = Number(raw);
  return Number.isFinite(n) ? clamp(n) : fallback;
}

function load(): Margins {
  const legacy = readKey(LEGACY_KEY, DEFAULT);
  return {
    x: readKey(KEY_X, legacy),
    y: readKey(KEY_Y, legacy),
  };
}

export function getPrintMargins(): Margins {
  return value;
}

export function setPrintMarginX(n: number) {
  value = { ...value, x: clamp(n) };
  try { window.localStorage.setItem(KEY_X, String(value.x)); } catch { /* keep it for this session only */ }
  listeners.forEach((l) => l());
}

export function setPrintMarginY(n: number) {
  value = { ...value, y: clamp(n) };
  try { window.localStorage.setItem(KEY_Y, String(value.y)); } catch { /* keep it for this session only */ }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}


const DEFAULT_VAL: Margins = { x: DEFAULT, y: DEFAULT };
export function usePrintMargins(): Margins {
  return useSyncExternalStore(subscribe, () => value, () => DEFAULT_VAL);
}
