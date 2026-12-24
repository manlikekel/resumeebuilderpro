import { ResumeData, emptyResumeData } from "@/types/resume";
import { newId } from "@/lib/id";

type Raw = Record<string, unknown>;

const isObj = (v: unknown): v is Raw => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v: unknown): string => (typeof v === "string" ? v : typeof v === "number" ? String(v) : "");

const list = <T>(v: unknown, fields: string[], extra?: (raw: Raw) => Raw): T[] =>
  (Array.isArray(v) ? v : []).filter(isObj).map((raw) => {
    const item: Raw = { id: str(raw.id) || newId() };
    fields.forEach((f) => (item[f] = str(raw[f])));
    return { ...item, ...extra?.(raw) } as T;
  });

/** Turns anything resume-shaped (older saves, AI output) into complete, safe data. */
export const normalizeResume = (input: unknown): ResumeData => {
  const d = isObj(input) ? input : {};
  const p = isObj(d.personal) ? d.personal : {};
  const personal = { ...emptyResumeData.personal };
  (Object.keys(personal) as (keyof typeof personal)[]).forEach((k) => (personal[k] = str(p[k])));
  if (typeof p.photo === "string" && p.photo.startsWith("data:image/")) personal.photo = p.photo;

  return {
    personal,
    experience: list(d.experience, ["company", "position", "startDate", "endDate", "description"], (r) => ({ current: r.current === true })),
    education: list(d.education, ["school", "degree", "field", "startDate", "endDate", "gpa"]),
    skills: list(d.skills, ["name", "category"], (r) => ({ level: Math.min(5, Math.max(1, Math.round(Number(r.level)) || 3)) })),
    projects: list(d.projects, ["name", "description", "url", "technologies"]),
    certifications: list(d.certifications, ["name", "issuer", "date", "credentialId", "url"]),
    references: list(d.references, ["name", "title", "company", "email", "phone", "relationship"]),
    licences: list(d.licences, ["name", "authority", "number", "ratings", "expiry"]),
    languages: list(d.languages, ["name", "level"]),
    custom: list(d.custom, ["title", "text"]),
  };
};
