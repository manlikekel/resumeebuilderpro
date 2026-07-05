import { Document, Packer, Paragraph, HeadingLevel, TextRun, AlignmentType } from "docx";
import { saveAs } from "file-saver";
import { ResumeData } from "@/types/resume";

const p = (text: string, opts: Partial<{ bold: boolean; size: number; heading: any; align: any; spacing: number }> = {}) =>
  new Paragraph({
    heading: opts.heading,
    alignment: opts.align,
    spacing: { after: opts.spacing ?? 100 },
    children: [new TextRun({ text, bold: opts.bold, size: opts.size })],
  });

const sectionHeading = (text: string) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 120 },
    children: [new TextRun({ text: text.toUpperCase(), bold: true, size: 26 })],
  });

const bullets = (text: string): Paragraph[] =>
  text
    .split(/\n/)
    .map((l) => l.replace(/^\s*[•\-*]\s*/, "").trim())
    .filter(Boolean)
    .map(
      (line) =>
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 60 },
          children: [new TextRun({ text: line, size: 22 })],
        }),
    );

export const exportResumeToDocx = async (d: ResumeData) => {
  const children: Paragraph[] = [];
  const per = d.personal;

  if (per.name) children.push(p(per.name, { bold: true, size: 40, align: AlignmentType.CENTER, spacing: 40 }));
  if (per.title) children.push(p(per.title, { size: 24, align: AlignmentType.CENTER, spacing: 40 }));
  const contact = [per.email, per.phone, per.location, per.website, per.linkedin].filter(Boolean).join(" | ");
  if (contact) children.push(p(contact, { size: 20, align: AlignmentType.CENTER, spacing: 200 }));

  if (per.summary) {
    children.push(sectionHeading("Professional Summary"));
    children.push(p(per.summary, { size: 22 }));
  }

  if (d.experience.length) {
    children.push(sectionHeading("Professional Experience"));
    d.experience.forEach((e) => {
      children.push(
        new Paragraph({
          spacing: { after: 40 },
          children: [
            new TextRun({ text: `${e.position}`, bold: true, size: 24 }),
            new TextRun({ text: e.company ? ` — ${e.company}` : "", size: 24 }),
          ],
        }),
      );
      const dates = `${e.startDate}${e.startDate || e.endDate || e.current ? " – " : ""}${e.current ? "Present" : e.endDate}`.trim();
      if (dates && dates !== "–") children.push(p(dates, { size: 20 }));
      if (e.description) children.push(...bullets(e.description));
    });
  }

  if (d.education.length) {
    children.push(sectionHeading("Education"));
    d.education.forEach((e) => {
      children.push(
        new Paragraph({
          spacing: { after: 40 },
          children: [
            new TextRun({ text: `${e.degree}${e.field ? `, ${e.field}` : ""}`, bold: true, size: 24 }),
          ],
        }),
      );
      children.push(p(`${e.school}${e.startDate || e.endDate ? ` (${e.startDate}${e.startDate && e.endDate ? " – " : ""}${e.endDate})` : ""}`, { size: 22 }));
      if (e.gpa) children.push(p(`GPA: ${e.gpa}`, { size: 20 }));
    });
  }

  if (d.skills.length) {
    children.push(sectionHeading("Skills"));
    const byCat: Record<string, string[]> = {};
    d.skills.forEach((s) => {
      const c = s.category || "General";
      (byCat[c] ||= []).push(s.name);
    });
    Object.entries(byCat).forEach(([c, arr]) =>
      children.push(
        new Paragraph({
          spacing: { after: 40 },
          children: [
            new TextRun({ text: `${c}: `, bold: true, size: 22 }),
            new TextRun({ text: arr.join(", "), size: 22 }),
          ],
        }),
      ),
    );
  }

  if (d.projects.length) {
    children.push(sectionHeading("Projects"));
    d.projects.forEach((pr) => {
      children.push(p(pr.name, { bold: true, size: 24 }));
      if (pr.technologies) children.push(p(`Tech: ${pr.technologies}`, { size: 20 }));
      if (pr.description) children.push(p(pr.description, { size: 22 }));
    });
  }

  if (d.certifications.length) {
    children.push(sectionHeading("Certifications"));
    d.certifications.forEach((c) =>
      children.push(p(`${c.name}${c.issuer ? ` — ${c.issuer}` : ""}${c.date ? ` (${c.date})` : ""}`, { size: 22 })),
    );
  }

  if (d.references.length) {
    children.push(sectionHeading("References"));
    d.references.forEach((r) => {
      children.push(p(`${r.name}${r.title ? `, ${r.title}` : ""}${r.company ? `, ${r.company}` : ""}`, { bold: true, size: 22 }));
      const c = [r.email, r.phone].filter(Boolean).join(" | ");
      if (c) children.push(p(c, { size: 20 }));
    });
  }

  const doc = new Document({
    sections: [{ properties: {}, children }],
  });
  const blob = await Packer.toBlob(doc);
  saveAs(blob, `${per.name || "Resume"}.docx`);
};
