import { ResumeData } from "@/types/resume";

export const SECTION_TITLES = {
  summary: "Summary",
  experience: "Experience",
  licences: "Licences & ratings",
  education: "Education",
  skills: "Skills",
  projects: "Projects",
  certifications: "Certifications",
  languages: "Languages",
  references: "References",
} as const;

export type BuiltInSection = keyof typeof SECTION_TITLES;
export const BUILT_IN = Object.keys(SECTION_TITLES) as BuiltInSection[];

const customKey = (id: string) => `custom:${id}`;

/** Every section that has something in it, custom ones before the references. */
export const filledSections = (d: ResumeData): string[] =>
  BUILT_IN.flatMap((k) => {
    const filled = k === "summary" ? d.personal.summary.trim() : d[k].length;
    const own = filled ? [k as string] : [];
    return k === "references" ? [...d.custom.map((c) => customKey(c.id)), ...own] : own;
  });

export const sectionTitle = (key: string, d: ResumeData): string =>
  key in SECTION_TITLES
    ? SECTION_TITLES[key as BuiltInSection]
    : d.custom.find((c) => customKey(c.id) === key)?.title || "Untitled section";

/** The user's order, with any section filled in since then slotted into its usual place. */
export const completeOrder = (order: string[] | undefined, d: ResumeData): string[] | undefined => {
  if (!order?.length) return undefined;
  const usual = filledSections(d);
  const out = [...order];
  usual.forEach((key, i) => {
    if (out.includes(key)) return;
    const before = usual.slice(0, i).reverse().find((k) => out.includes(k));
    out.splice(before ? out.indexOf(before) + 1 : 0, 0, key);
  });
  return out;
};

export const sortSections = <T,>(items: T[], keyOf: (t: T) => string, order: string[] | undefined): T[] =>
  order ? [...items].sort((a, b) => order.indexOf(keyOf(a)) - order.indexOf(keyOf(b))) : items;

/** Leaves out the sections the user has hidden. Their content is kept. */
export const visibleData = (d: ResumeData, hidden: string[] | undefined): ResumeData => {
  if (!hidden?.length) return d;
  const out = { ...d, custom: d.custom.filter((c) => !hidden.includes(customKey(c.id))) };
  BUILT_IN.forEach((k) => {
    if (!hidden.includes(k)) return;
    if (k === "summary") out.personal = { ...out.personal, summary: "" };
    else (out as Record<string, unknown>)[k] = [];
  });
  return out;
};
