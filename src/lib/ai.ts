import { supabase } from "@/integrations/supabase/client";
import { ResumeData } from "@/types/resume";

export interface AtsResult { score: number; matchedKeywords: string[]; missingKeywords: string[]; strengths: string[]; improvements: string[] }
export interface GrammarIssue { original: string; suggestion: string; reason: string }
export interface TailorResult { summary: string; experience: { id: string; description: string }[]; skillOrder: string[]; gaps: string[] }

const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && !!x.trim()) : []);

/** Calls an edge function and surfaces its own error message rather than a generic one. */
const invoke = async (fn: string, body: Record<string, unknown>): Promise<Record<string, unknown>> => {
  const { data, error } = await supabase.functions.invoke(fn, { body });
  if (error) {
    const res = (error as { context?: unknown }).context;
    let message = "";
    if (res instanceof Response) {
      try { message = (await res.json())?.error ?? ""; } catch { /* not JSON */ }
    }
    throw new Error(message || "Couldn't reach the AI. Check your connection and try again.");
  }
  if (data?.error) throw new Error(data.error);
  return data ?? {};
};

const ask = async (action: string, payload: Record<string, unknown>) => (await invoke("ai-assistant", { action, payload })).result;

const askText = async (action: string, payload: Record<string, unknown>) => {
  const r = await ask(action, payload);
  if (typeof r !== "string" || !r.trim()) throw new Error("The AI sent back an empty answer. Please try again.");
  return r.trim();
};

const askJson = async (action: string, payload: Record<string, unknown>) => ((await ask(action, payload)) ?? {}) as Record<string, unknown>;

export const parseResumeFile = async (payload: { text: string } | { pdfBase64: string }) => (await invoke("parse-resume", payload)).resume;

export const rewriteBullets = (p: { position: string; company: string; text: string }) => askText("rewrite_bullets", p);
export const writeSummary = (resumeText: string) => askText("generate_summary", { resumeText });
export const writeCoverLetter = (p: { resumeText: string; jobDescription: string; name: string }) => askText("cover_letter", p);

export const checkAts = async (resumeText: string, jobDescription: string): Promise<AtsResult> => {
  const r = await askJson("ats_score", { resumeText, jobDescription });
  return {
    score: Math.min(100, Math.max(0, Math.round(Number(r.score)) || 0)),
    matchedKeywords: strings(r.matchedKeywords),
    missingKeywords: strings(r.missingKeywords),
    strengths: strings(r.strengths),
    improvements: strings(r.improvements),
  };
};

export const checkGrammar = async (resumeText: string): Promise<GrammarIssue[]> => {
  const r = await askJson("grammar_check", { resumeText });
  return (Array.isArray(r.issues) ? r.issues : []).filter(
    (i): i is GrammarIssue => !!i && typeof i.original === "string" && typeof i.suggestion === "string" && !!i.original && i.original !== i.suggestion,
  );
};

export const tailorResume = async (d: ResumeData, jobDescription: string): Promise<TailorResult> => {
  const r = await askJson("tailor_resume", {
    jobDescription,
    // Contact details, photo and references aren't needed, so they aren't sent
    resume: {
      title: d.personal.title,
      summary: d.personal.summary,
      experience: d.experience,
      skills: d.skills.map(({ id, name }) => ({ id, name })),
      education: d.education,
      projects: d.projects,
      certifications: d.certifications.map(({ name, issuer, date }) => ({ name, issuer, date })),
      licences: d.licences.map(({ name, authority, ratings }) => ({ name, authority, ratings })),
      languages: d.languages,
      other: d.custom.map(({ title, text }) => ({ title, text })),
    },
  });
  const known = new Set(d.experience.map((e) => e.id));
  return {
    summary: typeof r.summary === "string" ? r.summary.trim() : "",
    experience: (Array.isArray(r.experience) ? r.experience : []).filter(
      (e): e is { id: string; description: string } => !!e && known.has(e.id) && typeof e.description === "string" && !!e.description.trim(),
    ),
    skillOrder: strings(r.skillOrder),
    gaps: strings(r.gaps),
  };
};
