import {
  CoverLetter, ResumeCustomization, ResumeData, TemplateId,
  defaultCustomization, emptyResumeData, isTemplateId,
} from "@/types/resume";
import { newId } from "@/lib/id";
import { normalizeResume } from "@/lib/normalizeResume";

export interface SavedResume {
  id: string;
  name: string;
  updatedAt: number;
  data: ResumeData;
  customization: ResumeCustomization;
  template: TemplateId;
  letters: CoverLetter[];
}

export type ResumeContent = Omit<SavedResume, "updatedAt">;

const LIBRARY_KEY = "resume-library-v1";
const CURRENT_KEY = "resume-current-id-v1";
const LEGACY_KEY = "resume-builder-state-v1";

const read = (key: string): string | null => {
  try { return localStorage.getItem(key); } catch { return null; }
};

export const clean = (r: Partial<SavedResume>): SavedResume => ({
  id: r.id || newId(),
  name: r.name || "Untitled Resume",
  updatedAt: r.updatedAt || Date.now(),
  data: normalizeResume(r.data),
  customization: { ...defaultCustomization, ...r.customization },
  template: isTemplateId(r.template) ? r.template : "classic",
  letters: Array.isArray(r.letters) ? r.letters : [],
});

export const listResumes = (): SavedResume[] => {
  try {
    const arr = JSON.parse(read(LIBRARY_KEY) || "[]");
    return Array.isArray(arr) ? arr.map(clean).sort((a, b) => b.updatedAt - a.updatedAt) : [];
  } catch { return []; }
};

/** Returns false when the browser refuses the write (storage full or blocked). */
export const writeAll = (arr: SavedResume[]): boolean => {
  try {
    localStorage.setItem(LIBRARY_KEY, JSON.stringify(arr));
    return true;
  } catch { return false; }
};

export const getCurrentId = (): string | null => read(CURRENT_KEY);
export const setCurrentId = (id: string) => {
  try { localStorage.setItem(CURRENT_KEY, id); } catch { /* storage blocked: nothing to remember */ }
};

export const getResume = (id: string): SavedResume | undefined => listResumes().find((r) => r.id === id);

export const saveResume = (r: ResumeContent): boolean => {
  const saved = { ...r, updatedAt: Date.now() };
  return writeAll([saved, ...listResumes().filter((x) => x.id !== r.id)]);
};

/** Adds a resume without opening it. Returns null if it could not be stored. */
export const addResume = (r: Partial<SavedResume> & { name: string }): SavedResume | null => {
  const created = clean({ ...r, id: newId(), updatedAt: Date.now() });
  return writeAll([created, ...listResumes()]) ? created : null;
};

export const createResume = (name: string): SavedResume => {
  const r = clean({ name, data: emptyResumeData, template: "flagship" });
  writeAll([r, ...listResumes()]);
  setCurrentId(r.id);
  return r;
};

export const duplicateResume = (id: string): SavedResume | null => {
  const src = getResume(id);
  return src ? addResume({ ...src, name: `${src.name} (Copy)` }) : null;
};

export const renameResume = (id: string, name: string): boolean =>
  writeAll(listResumes().map((r) => (r.id === id ? { ...r, name, updatedAt: Date.now() } : r)));

export const deleteResume = (id: string): boolean => {
  const ok = writeAll(listResumes().filter((r) => r.id !== id));
  if (ok && getCurrentId() === id) {
    try { localStorage.removeItem(CURRENT_KEY); } catch { /* ignore */ }
  }
  return ok;
};

/** Opens the last used resume, the newest one, or a blank one. */
export const openInitialResume = (): SavedResume => {
  const all = listResumes();
  if (!all.length) {
    try {
      const legacy = JSON.parse(read(LEGACY_KEY) || "null");
      if (legacy?.data) {
        const r = clean({ ...legacy, id: undefined, name: legacy.data?.personal?.name ? `${legacy.data.personal.name}'s Resume` : "My Resume" });
        writeAll([r]);
        setCurrentId(r.id);
        return r;
      }
    } catch { /* unreadable legacy data: start fresh */ }
    return createResume("My Resume");
  }
  const r = all.find((x) => x.id === getCurrentId()) ?? all[0];
  setCurrentId(r.id);
  return r;
};
