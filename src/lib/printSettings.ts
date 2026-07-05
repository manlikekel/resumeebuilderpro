import { useSyncExternalStore } from "react";

const KEY = "resume-print-margin-mm";
const DEFAULT = 10;
const listeners = new Set<() => void>();
let value = load();

function load(): number {
  if (typeof window === "undefined") return DEFAULT;
  const raw = window.localStorage.getItem(KEY);
  const n = raw == null ? DEFAULT : Number(raw);
  return Number.isFinite(n) ? Math.max(0, Math.min(30, n)) : DEFAULT;
}

function applyStyle(v: number) {
  if (typeof document === "undefined") return;
  let el = document.getElementById("print-margin-style") as HTMLStyleElement | null;
  if (!el) {
    el = document.createElement("style");
    el.id = "print-margin-style";
    document.head.appendChild(el);
  }
  el.textContent = `@media print { @page { size: A4; margin: ${v}mm; } }`;
}

export function getPrintMargin() {
  return value;
}

export function setPrintMargin(v: number) {
  value = Math.max(0, Math.min(30, Math.round(v)));
  if (typeof window !== "undefined") {
    window.localStorage.setItem(KEY, String(value));
  }
  applyStyle(value);
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

// Initialize @page style once on module load
applyStyle(value);

export function usePrintMargin() {
  return useSyncExternalStore(subscribe, () => value, () => DEFAULT);
}
