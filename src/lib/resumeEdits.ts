import { ResumeData } from "@/types/resume";
import { TailorResult } from "@/lib/ai";

/** Applies tailoring as wording and order changes only: no job, skill or fact is added or dropped. */
export const applyTailoring = (d: ResumeData, t: TailorResult): ResumeData => {
  const text = new Map(t.experience.map((e) => [e.id, e.description]));
  const rank = new Map(t.skillOrder.map((id, i) => [id, i]));
  return {
    ...d,
    personal: { ...d.personal, summary: t.summary || d.personal.summary },
    experience: d.experience.map((e) => ({ ...e, description: text.get(e.id) || e.description })),
    skills: [...d.skills].sort((a, b) => (rank.get(a.id) ?? 1e6) - (rank.get(b.id) ?? 1e6)),
  };
};

const mapText = (d: ResumeData, f: (s: string) => string): ResumeData => ({
  ...d,
  personal: { ...d.personal, title: f(d.personal.title), summary: f(d.personal.summary) },
  experience: d.experience.map((e) => ({ ...e, position: f(e.position), description: f(e.description) })),
  projects: d.projects.map((p) => ({ ...p, name: f(p.name), description: f(p.description) })),
  custom: d.custom.map((c) => ({ ...c, title: f(c.title), text: f(c.text) })),
  skills: d.skills.map((s) => ({ ...s, name: f(s.name) })),
});

export const hasText = (d: ResumeData, needle: string): boolean => {
  let found = false;
  mapText(d, (s) => { found ||= s.includes(needle); return s; });
  return found;
};

/** Replaces the first match only, wherever it is. */
export const replaceText = (d: ResumeData, from: string, to: string): ResumeData => {
  let done = false;
  return mapText(d, (s) => {
    if (done || !s.includes(from)) return s;
    done = true;
    return s.replace(from, () => to);
  });
};
