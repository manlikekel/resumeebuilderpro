import { CSSProperties, ReactNode } from "react";
import { ResumeData } from "@/types/resume";
import { Bullets, CredentialItem, certItems, dateRange, join, languageLine, licenceItems } from "./shared";

/** Building blocks for the newer templates: each sets a look, the kit makes sure no field is left out. */
export interface Look {
  ink: string;
  soft: string;
  accent: string;
  heading: string;
  size: number;
  leading: number;
  /** Dates sit on their own line, for narrow columns */
  stacked?: boolean;
}

const Row = ({ left, right, look, style }: { left: ReactNode; right?: string; look: Look; style?: CSSProperties }) => (
  <div style={{ display: look.stacked ? "block" : "flex", justifyContent: "space-between", gap: "16px", alignItems: "baseline", ...style }}>
    <div>{left}</div>
    {right && <p style={{ fontSize: look.size - 1, color: look.soft, whiteSpace: look.stacked ? "normal" : "nowrap" }}>{right}</p>}
  </div>
);

const Title = ({ children, look }: { children: ReactNode; look: Look }) => (
  <p style={{ fontFamily: look.heading, fontSize: look.size + 1.5, fontWeight: 700, color: look.ink, lineHeight: 1.4 }}>{children}</p>
);

const small = (look: Look): CSSProperties => ({ fontSize: look.size - 0.5, color: look.soft });
const entry: CSSProperties = { marginBottom: 14 };

export const Text = ({ text, look, style }: { text: string; look: Look; style?: CSSProperties }) => (
  <Bullets text={text} style={{ fontSize: look.size, lineHeight: look.leading, color: look.ink, ...style }} />
);

export const ExperienceList = ({ data, look }: { data: ResumeData; look: Look }) => (
  <>
    {data.experience.map((e) => (
      <div key={e.id} style={{ marginBottom: 18 }}>
        <Row
          look={look} right={dateRange(e)}
          left={<><Title look={look}>{e.position}</Title><p style={{ fontSize: look.size, color: look.accent, fontWeight: 700 }}>{e.company}</p></>}
        />
        {e.description && <Text text={e.description} look={look} style={{ marginTop: 5 }} />}
      </div>
    ))}
  </>
);

export const EducationList = ({ data, look }: { data: ResumeData; look: Look }) => (
  <>
    {data.education.map((e) => (
      <div key={e.id} style={entry}>
        <Row look={look} right={dateRange(e)} left={<Title look={look}>{join([e.degree, e.field], ", ") || e.school}</Title>} />
        <p style={small(look)}>{join([(e.degree || e.field) && e.school, e.gpa && `GPA ${e.gpa}`])}</p>
      </div>
    ))}
  </>
);

const Credentials = ({ items, look }: { items: CredentialItem[]; look: Look }) => (
  <>
    {items.map((c) => (
      <div key={c.id} style={entry}>
        <Row look={look} right={c.date} left={<Title look={look}>{c.name}</Title>} />
        <p style={small(look)}>{join([c.issuer, c.credentialId && `No. ${c.credentialId}`])}</p>
        {c.detail && <p style={{ fontSize: look.size - 0.5, color: look.ink }}>{c.detail}</p>}
      </div>
    ))}
  </>
);

export const LicenceList = ({ data, look }: { data: ResumeData; look: Look }) => <Credentials items={licenceItems(data.licences)} look={look} />;
export const CertificationList = ({ data, look }: { data: ResumeData; look: Look }) => <Credentials items={certItems(data.certifications)} look={look} />;

export const ProjectList = ({ data, look }: { data: ResumeData; look: Look }) => (
  <>
    {data.projects.map((p) => (
      <div key={p.id} style={entry}>
        <Row look={look} right={p.url} left={<Title look={look}>{p.name}</Title>} />
        {p.description && <Text text={p.description} look={look} />}
        {p.technologies && <p style={small(look)}>{p.technologies}</p>}
      </div>
    ))}
  </>
);

/** Skills as text, grouped when the user has given groups. */
export const SkillText = ({ data, look }: { data: ResumeData; look: Look }) => {
  const groups = new Map<string, string[]>();
  data.skills.filter((s) => s.name).forEach((s) => groups.set(s.category, [...(groups.get(s.category) ?? []), s.name]));
  const named = groups.size > 1 && [...groups.values()].some((g) => g.length > 1);
  const line: CSSProperties = { fontSize: look.size, lineHeight: look.leading, color: look.ink };
  return named ? (
    <div style={{ marginBottom: 14 }}>
      {[...groups].map(([name, list]) => (
        <p key={name} style={{ ...line, marginBottom: 2 }}>{name && <strong style={{ fontWeight: 700 }}>{name}: </strong>}{list.join(", ")}</p>
      ))}
    </div>
  ) : (
    <p style={{ ...line, marginBottom: 14 }}>{[...groups.values()].flat().join(", ")}</p>
  );
};

export const SkillLines = ({ data, look }: { data: ResumeData; look: Look }) => (
  <div style={{ marginBottom: 14 }}>
    {data.skills.filter((s) => s.name).map((s) => (
      <p key={s.id} style={{ fontSize: look.size, lineHeight: look.leading, color: look.ink }}>{s.name}</p>
    ))}
  </div>
);

export const LanguageText = ({ data, look }: { data: ResumeData; look: Look }) => (
  <p style={{ fontSize: look.size, lineHeight: look.leading, color: look.ink, marginBottom: 14 }}>{languageLine(data.languages)}</p>
);

export const ReferenceList = ({ data, look, columns = 2 }: { data: ResumeData; look: Look; columns?: number }) => (
  <div style={{ display: "grid", gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, columnGap: 24, rowGap: 14, marginBottom: 14 }}>
    {data.references.map((r) => (
      <div key={r.id}>
        <Title look={look}>{r.name}</Title>
        {[join([r.title, r.company], ", "), r.relationship, r.email, r.phone].filter(Boolean).map((t, i) => <p key={i} style={small(look)}>{t}</p>)}
      </div>
    ))}
  </div>
);

export type SectionKey = "summary" | "experience" | "licences" | "education" | "skills" | "projects" | "certifications" | "languages" | "references";

const TITLES: Record<SectionKey, string> = {
  summary: "Profile", experience: "Experience", licences: "Licences & ratings", education: "Education", skills: "Skills",
  projects: "Projects", certifications: "Certifications", languages: "Languages", references: "References",
};

/** The sections that have something in them, in the order asked for. */
export const sections = (data: ResumeData, look: Look, order: SectionKey[], opts: { skillLines?: boolean; refColumns?: number } = {}) => {
  const body: Record<SectionKey, () => ReactNode> = {
    summary: () => <Text text={data.personal.summary} look={look} style={{ marginBottom: 14 }} />,
    experience: () => <ExperienceList data={data} look={look} />,
    licences: () => <LicenceList data={data} look={look} />,
    education: () => <EducationList data={data} look={look} />,
    skills: () => (opts.skillLines ? <SkillLines data={data} look={look} /> : <SkillText data={data} look={look} />),
    projects: () => <ProjectList data={data} look={look} />,
    certifications: () => <CertificationList data={data} look={look} />,
    languages: () => <LanguageText data={data} look={look} />,
    references: () => <ReferenceList data={data} look={look} columns={opts.refColumns} />,
  };
  return order.flatMap((k): { key: string; title: string; body: ReactNode }[] => {
    const filled = k === "summary" ? data.personal.summary.trim() : data[k].length;
    const own = filled ? [{ key: k, title: TITLES[k], body: body[k]() }] : [];
    if (k !== "references") return own;
    const custom = data.custom.map((s) => ({ key: `custom:${s.id}`, title: s.title, body: <Text text={s.text} look={look} style={{ marginBottom: 14 }} /> }));
    return [...custom, ...own];
  });
};

export const contactItems = (data: ResumeData) => {
  const p = data.personal;
  return [p.phone, p.email, p.location, p.linkedin, p.website].filter(Boolean);
};

export const Photo = ({ src, size, radius = "50%", style }: { src?: string; size: number; radius?: string; style?: CSSProperties }) =>
  src ? <img src={src} alt="" style={{ width: size, height: size, borderRadius: radius, objectFit: "cover", flexShrink: 0, display: "block", ...style }} /> : null;
