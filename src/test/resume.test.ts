import { beforeEach, describe, expect, it, vi } from "vitest";
import { emptyResumeData, isEmptyResume, isTemplateId, sampleResumeData } from "@/types/resume";
import { normalizeResume } from "@/lib/normalizeResume";
import { createResume, deleteResume, duplicateResume, getResume, listResumes, openInitialResume, saveResume } from "@/lib/resumeLibrary";
import { resumeToPlainText } from "@/lib/resumeText";
import { applyTailoring, hasText, replaceText } from "@/lib/resumeEdits";
import { safeFilename } from "@/lib/filename";

beforeEach(() => localStorage.clear());

describe("resume data", () => {
  it("fills in anything missing from older saves or AI output", () => {
    const d = normalizeResume({ personal: { name: "Ada", email: null }, experience: [{ company: "X", current: "yes" }, null, "bad"], skills: [{ name: "Go", level: 99 }] });
    expect(d.personal.email).toBe("");
    expect(d.experience).toHaveLength(1);
    expect(d.experience[0]).toMatchObject({ company: "X", position: "", current: false });
    expect(d.skills[0].level).toBe(5);
    expect(d.licences).toEqual([]);
    expect(isEmptyResume(normalizeResume(null))).toBe(true);
  });

  it("only accepts real template names", () => {
    expect(isTemplateId("classic")).toBe(true);
    expect(isTemplateId("foo")).toBe(false);
    expect(isTemplateId("constructor")).toBe(false);
  });
});

describe("library", () => {
  it("starts blank, not with sample data", () => {
    expect(isEmptyResume(openInitialResume().data)).toBe(true);
  });

  it("keeps resumes saved by the previous version", () => {
    localStorage.setItem("resume-library-v1", JSON.stringify([{ id: "a", name: "Old", updatedAt: 5, template: "gone", data: { personal: { name: "Kel" }, experience: [] } }]));
    localStorage.setItem("resume-current-id-v1", "a");
    const r = openInitialResume();
    expect(r).toMatchObject({ id: "a", template: "classic", letters: [] });
    expect(r.data.personal.name).toBe("Kel");
    expect(r.data.languages).toEqual([]);
  });

  it("moves over the original single resume", () => {
    localStorage.setItem("resume-builder-state-v1", JSON.stringify({ data: sampleResumeData, template: "modern" }));
    expect(openInitialResume()).toMatchObject({ name: "Alex Johnson's Resume", template: "modern" });
  });

  it("saves, copies and deletes", () => {
    const r = createResume("One");
    expect(saveResume({ ...r, name: "Two" })).toBe(true);
    expect(getResume(r.id)?.name).toBe("Two");
    expect(duplicateResume(r.id)?.name).toBe("Two (Copy)");
    deleteResume(r.id);
    expect(listResumes().map((x) => x.name)).toEqual(["Two (Copy)"]);
  });

  it("reports a full browser store instead of crashing", () => {
    const r = createResume("One");
    const spy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("quota"); });
    expect(saveResume(r)).toBe(false);
    spy.mockRestore();
  });
});

describe("text and edits", () => {
  const d = { ...sampleResumeData, licences: [{ id: "l", name: "AMEL", authority: "NCAA", number: "77", ratings: "CRJ-200", expiry: "2028" }], languages: [{ id: "g", name: "English", level: "Fluent" }] };

  it("exports the new sections", () => {
    const t = resumeToPlainText(d);
    expect(t).toContain("AMEL — NCAA — No. 77 — Valid to 2028");
    expect(t).toContain("Ratings: CRJ-200");
    expect(t).toContain("English (Fluent)");
  });

  it("never gives contact details to the AI tools", () => {
    const t = resumeToPlainText({ ...d, references: [{ id: "r", name: "Ref Person", title: "", company: "", email: "", phone: "", relationship: "" }] }, { forAI: true });
    for (const s of [d.personal.email, d.personal.phone, d.personal.linkedin, "No. 77", "Ref Person"]) expect(t).not.toContain(s);
  });

  it("tailoring changes wording and order, never drops anything", () => {
    const out = applyTailoring(d, { summary: "", experience: [{ id: "exp-1", description: "• New" }], skillOrder: ["s8"], gaps: [] });
    expect(out.personal.summary).toBe(d.personal.summary);
    expect(out.experience.map((e) => e.id)).toEqual(d.experience.map((e) => e.id));
    expect(out.experience[0].description).toBe("• New");
    expect(out.skills[0].id).toBe("s8");
    expect(out.skills).toHaveLength(d.skills.length);
  });

  it("replaces one match and treats $ literally", () => {
    const e = { ...emptyResumeData, personal: { ...emptyResumeData.personal, summary: "teh teh" } };
    expect(replaceText(e, "teh", "$&the").personal.summary).toBe("$&the teh");
    expect(hasText(e, "zzz")).toBe(false);
  });

  it("makes safe file names", () => {
    expect(safeFilename('A/B: "C"')).toBe("A B C");
    expect(safeFilename("///")).toBe("Resume");
  });
});
