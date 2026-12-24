import { ResumeData } from "@/types/resume";

// Convert resume data to plain readable text (great for ATS + as AI input)
export const resumeToPlainText = (d: ResumeData, opts: { forAI?: boolean } = {}): string => {
  const p = d.personal;
  const lines: string[] = [];
  if (p.name) lines.push(p.name.toUpperCase());
  if (p.title) lines.push(p.title);
  const contact = [p.email, p.phone, p.location, p.website, p.linkedin].filter(Boolean).join(" | ");
  // The AI tools never need contact details or references, so those stay on the device
  if (contact && !opts.forAI) lines.push(contact);
  lines.push("");

  if (p.summary) {
    lines.push("PROFESSIONAL SUMMARY");
    lines.push(p.summary);
    lines.push("");
  }

  if (d.experience.length) {
    lines.push("PROFESSIONAL EXPERIENCE");
    d.experience.forEach((e) => {
      lines.push(`${e.position}${e.company ? ` — ${e.company}` : ""}`);
      const dates = [e.startDate, e.current ? "Present" : e.endDate].filter(Boolean).join(" – ");
      if (dates) lines.push(dates);
      if (e.description) lines.push(e.description);
      lines.push("");
    });
  }

  if (d.education.length) {
    lines.push("EDUCATION");
    d.education.forEach((e) => {
      lines.push(`${e.degree}${e.field ? `, ${e.field}` : ""}`);
      lines.push(`${e.school}${e.startDate || e.endDate ? ` (${e.startDate}${e.startDate && e.endDate ? " – " : ""}${e.endDate})` : ""}`);
      if (e.gpa) lines.push(`GPA: ${e.gpa}`);
      lines.push("");
    });
  }

  if (d.skills.length) {
    lines.push("SKILLS");
    const byCat: Record<string, string[]> = {};
    d.skills.forEach((s) => {
      const c = s.category || "General";
      (byCat[c] ||= []).push(s.name);
    });
    Object.entries(byCat).forEach(([c, arr]) => lines.push(`${c}: ${arr.join(", ")}`));
    lines.push("");
  }

  if (d.projects.length) {
    lines.push("PROJECTS");
    d.projects.forEach((p) => {
      lines.push(p.name);
      if (p.technologies) lines.push(`Tech: ${p.technologies}`);
      if (p.description) lines.push(p.description);
      if (p.url) lines.push(p.url);
      lines.push("");
    });
  }

  if (d.licences.length) {
    lines.push("LICENCES & RATINGS");
    d.licences.forEach((l) => {
      lines.push([l.name, l.authority, l.number && !opts.forAI && `No. ${l.number}`, l.expiry && `Valid to ${l.expiry}`].filter(Boolean).join(" — "));
      if (l.ratings) lines.push(`Ratings: ${l.ratings}`);
    });
    lines.push("");
  }

  if (d.certifications.length) {
    lines.push("CERTIFICATIONS");
    d.certifications.forEach((c) => {
      lines.push(`${c.name}${c.issuer ? ` — ${c.issuer}` : ""}${c.date ? ` (${c.date})` : ""}${c.credentialId && !opts.forAI ? ` — No. ${c.credentialId}` : ""}`);
    });
    lines.push("");
  }

  if (d.languages.length) {
    lines.push("LANGUAGES");
    lines.push(d.languages.map((l) => (l.level ? `${l.name} (${l.level})` : l.name)).join(", "));
    lines.push("");
  }

  if (d.references.length && !opts.forAI) {
    lines.push("REFERENCES");
    d.references.forEach((r) => {
      lines.push(`${r.name}${r.title ? `, ${r.title}` : ""}${r.company ? `, ${r.company}` : ""}`);
      if (r.relationship) lines.push(r.relationship);
      const c = [r.email, r.phone].filter(Boolean).join(" | ");
      if (c) lines.push(c);
    });
  }

  return lines.join("\n");
};
