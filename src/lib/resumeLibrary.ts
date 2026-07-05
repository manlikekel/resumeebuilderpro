import { ResumeData, ResumeCustomization, TemplateId, defaultResumeData, defaultCustomization } from "@/types/resume";

export interface SavedResume {
  id: string;
  name: string;
  updatedAt: number;
  data: ResumeData;
  customization: ResumeCustomization;
  template: TemplateId;
}

const LIBRARY_KEY = "resume-library-v1";
const CURRENT_KEY = "resume-current-id-v1";

const rid = () => Math.random().toString(36).slice(2, 10);

export const listResumes = (): SavedResume[] => {
  try {
    const raw = localStorage.getItem(LIBRARY_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as SavedResume[];
    return Array.isArray(arr) ? arr.sort((a, b) => b.updatedAt - a.updatedAt) : [];
  } catch { return []; }
};

const writeAll = (arr: SavedResume[]) => {
  localStorage.setItem(LIBRARY_KEY, JSON.stringify(arr));
};

export const getCurrentId = (): string | null => localStorage.getItem(CURRENT_KEY);
export const setCurrentId = (id: string) => localStorage.setItem(CURRENT_KEY, id);

export const getResume = (id: string): SavedResume | undefined =>
  listResumes().find((r) => r.id === id);

export const upsertResume = (r: Omit<SavedResume, "updatedAt"> & { updatedAt?: number }): SavedResume => {
  const all = listResumes();
  const idx = all.findIndex((x) => x.id === r.id);
  const merged: SavedResume = { ...r, updatedAt: Date.now() };
  if (idx >= 0) all[idx] = merged; else all.unshift(merged);
  writeAll(all);
  return merged;
};

export const createResume = (name: string): SavedResume => {
  const r: SavedResume = {
    id: rid(),
    name: name || "Untitled Resume",
    updatedAt: Date.now(),
    data: defaultResumeData,
    customization: defaultCustomization,
    template: "classic",
  };
  const all = listResumes();
  all.unshift(r);
  writeAll(all);
  setCurrentId(r.id);
  return r;
};

export const duplicateResume = (id: string): SavedResume | null => {
  const src = getResume(id);
  if (!src) return null;
  const copy: SavedResume = { ...src, id: rid(), name: `${src.name} (Copy)`, updatedAt: Date.now() };
  const all = listResumes();
  all.unshift(copy);
  writeAll(all);
  return copy;
};

export const renameResume = (id: string, name: string) => {
  const all = listResumes();
  const idx = all.findIndex((x) => x.id === id);
  if (idx < 0) return;
  all[idx] = { ...all[idx], name, updatedAt: Date.now() };
  writeAll(all);
};

export const deleteResume = (id: string) => {
  const all = listResumes().filter((x) => x.id !== id);
  writeAll(all);
  if (getCurrentId() === id) localStorage.removeItem(CURRENT_KEY);
};

// One-time migration from the old single-resume state key
export const migrateLegacyState = (): SavedResume | null => {
  try {
    const legacy = localStorage.getItem("resume-builder-state-v1");
    if (!legacy) return null;
    const existing = listResumes();
    if (existing.length > 0) return null;
    const parsed = JSON.parse(legacy);
    const r: SavedResume = {
      id: rid(),
      name: parsed?.data?.personal?.name ? `${parsed.data.personal.name}'s Resume` : "My Resume",
      updatedAt: Date.now(),
      data: parsed.data ?? defaultResumeData,
      customization: parsed.customization ?? defaultCustomization,
      template: parsed.template ?? "classic",
    };
    writeAll([r]);
    setCurrentId(r.id);
    return r;
  } catch { return null; }
};
