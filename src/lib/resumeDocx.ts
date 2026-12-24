import { Document, Packer, Paragraph, HeadingLevel, TextRun, AlignmentType, IParagraphOptions } from "docx";
import { saveAs } from "file-saver";
import { ResumeData } from "@/types/resume";
import { completeOrder, sortSections } from "@/lib/sections";
import { safeFilename } from "@/lib/filename";

const p = (text: string, opts: Partial<{ bold: boolean; size: number; heading: IParagraphOptions["heading"]; align: IParagraphOptions["alignment"]; spacing: number }> = {}) =>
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

const lines = (text: string): Paragraph[] =>
  text.split("\n").filter((l) => l.trim()).flatMap((l) => (/^\s*[•\-*]\s/.test(l) ? bullets(l) : [p(l.trim(), { size: 22 })]));

type Paper = "a4" | "letter";
const FONT = "Calibri";
const margin = 1080; // 0.75 inch

const save = async (children: Paragraph[], filename: string, title: string, paper: Paper = "a4") => {
  const doc = new Document({
    title,
    styles: { default: { document: { run: { font: FONT } }, heading2: { run: { font: FONT, color: "1A1A1A" } } } },
    sections: [{ properties: { page: { size: paper === "letter" ? { width: 12240, height: 15840 } : { width: 11906, height: 16838 }, margin: { top: margin, bottom: margin, left: margin, right: margin } } }, children }],
  });
  saveAs(await Packer.toBlob(doc), filename);
};

export const exportLetterToDocx = (body: string, name: string, filename: string, paper?: Paper) =>
  save(body.split("\n").map((l) => p(l, { size: 22, spacing: l.trim() ? 160 : 0 })), filename, `Cover letter - ${name}`, paper);

export const exportResumeToDocx = async (d: ResumeData, opts: { order?: string[]; paper?: Paper } = {}) => {
  let children: Paragraph[] = [];
  const header = children;
  const parts: { key: string; content: Paragraph[] }[] = [];
  const section = (key: string) => { children = []; parts.push({ key, content: children }); };
  const per = d.personal;

  if (per.name) children.push(p(per.name, { bold: true, size: 40, align: AlignmentType.CENTER, spacing: 40 }));
  if (per.title) children.push(p(per.title, { size: 24, align: AlignmentType.CENTER, spacing: 40 }));
  const contact = [per.email, per.phone, per.location, per.website, per.linkedin].filter(Boolean).join(" | ");
  if (contact) children.push(p(contact, { size: 20, align: AlignmentType.CENTER, spacing: 200 }));

  if (per.summary) {
    section("summary");
    children.push(sectionHeading("Professional Summary"));
    children.push(...lines(per.summary));
  }

  if (d.experience.length) {
    section("experience");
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
      const dates = [e.startDate, e.current ? "Present" : e.endDate].filter(Boolean).join(" – ");
      if (dates) children.push(p(dates, { size: 20 }));
      if (e.description) children.push(...lines(e.description));
    });
  }

  if (d.education.length) {
    section("education");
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
    section("skills");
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
    section("projects");
    children.push(sectionHeading("Projects"));
    d.projects.forEach((pr) => {
      children.push(p(pr.name, { bold: true, size: 24 }));
      if (pr.technologies) children.push(p(`Tech: ${pr.technologies}`, { size: 20 }));
      if (pr.description) children.push(...lines(pr.description));
      if (pr.url) children.push(p(pr.url, { size: 20 }));
    });
  }

  if (d.licences.length) {
    section("licences");
    children.push(sectionHeading("Licences & Ratings"));
    d.licences.forEach((l) => {
      children.push(p(l.name, { bold: true, size: 24, spacing: 40 }));
      const line = [l.authority, l.number && `No. ${l.number}`, l.expiry && `Valid to ${l.expiry}`].filter(Boolean).join(" | ");
      if (line) children.push(p(line, { size: 22, spacing: 40 }));
      if (l.ratings) children.push(p(`Ratings: ${l.ratings}`, { size: 22 }));
    });
  }

  if (d.certifications.length) {
    section("certifications");
    children.push(sectionHeading("Certifications"));
    d.certifications.forEach((c) =>
      children.push(p(`${c.name}${c.issuer ? ` — ${c.issuer}` : ""}${c.date ? ` (${c.date})` : ""}${c.credentialId ? ` — No. ${c.credentialId}` : ""}`, { size: 22 })),
    );
  }

  if (d.languages.length) {
    section("languages");
    children.push(sectionHeading("Languages"));
    children.push(p(d.languages.map((l) => (l.level ? `${l.name} (${l.level})` : l.name)).join(", "), { size: 22 }));
  }

  d.custom.forEach((c) => {
    section(`custom:${c.id}`);
    children.push(sectionHeading(c.title), ...lines(c.text));
  });

  if (d.references.length) {
    section("references");
    children.push(sectionHeading("References"));
    d.references.forEach((r) => {
      children.push(p(`${r.name}${r.title ? `, ${r.title}` : ""}${r.company ? `, ${r.company}` : ""}`, { bold: true, size: 22 }));
      const c = [r.email, r.phone].filter(Boolean).join(" | ");
      if (c) children.push(p(c, { size: 20 }));
    });
  }

  await save([...header, ...sortSections(parts, (x) => x.key, completeOrder(opts.order, d)).flatMap((x) => x.content)], `${safeFilename(per.name || "Resume")}.docx`, per.name || "Resume", opts.paper);
};
