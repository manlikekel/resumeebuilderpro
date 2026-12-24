import { ResumeCustomization, ResumeData } from "@/types/resume";
import { Look, Photo, contactItems, sections } from "./kit";

const initials = (name: string) => {
  const parts = name.normalize("NFC").trim().split(/\s+/).filter(Boolean);
  const pick = parts.length > 1 ? [parts[0], parts[parts.length - 1]] : parts;
  return pick.map((w) => [...w][0].toUpperCase()).join("") || "YN";
};

/** A solid block with the initials (or photo) beside a full-width name band. */
export const MonogramTemplate = ({ data, customization: c }: { data: ResumeData; customization?: ResumeCustomization }) => {
  const heading = c?.headingFont || "'Resume Gelasio', serif";
  const look: Look = { ink: c?.textColor || "#22201d", soft: c?.textColor || "#66615a", accent: c?.primaryColor || "#8a3b12", heading, size: 13, leading: 1.55 };
  const { personal: p } = data;
  const wide = sections(data, look, ["summary", "experience"]);
  const pairs = sections(data, { ...look, stacked: true }, ["licences", "education", "skills", "certifications", "projects", "languages"], { refColumns: 1 });
  const refs = sections(data, look, ["references"]);
  const h2 = { fontFamily: heading, fontSize: "17px", fontWeight: 700, lineHeight: 1.3, borderBottom: `2px solid ${look.accent}`, paddingBottom: "5px", marginBottom: "10px" } as const;
  const block = (s: (typeof wide)[number]) => <div key={s.key} data-section={s.key} style={{ marginBottom: "10px" }}><h2 style={h2}>{s.title}</h2><div>{s.body}</div></div>;
  const left = pairs.filter((_, i) => i % 2 === 0);
  const right = pairs.filter((_, i) => i % 2 === 1);
  return (
    <div style={{ fontFamily: c?.bodyFont || "'Resume Arimo', sans-serif", color: look.ink, backgroundColor: c?.backgroundColor || "#ffffff", width: "794px", minHeight: "1123px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "stretch", minHeight: "148px", marginBottom: "30px" }}>
        {p.photo ? <Photo src={p.photo} size={148} radius="0" /> : (
          <div style={{ width: "148px", flexShrink: 0, backgroundColor: look.accent, color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontFamily: heading, fontSize: "58px", lineHeight: 1 }}>{initials(p.name)}</span>
          </div>
        )}
        <div style={{ flex: 1, backgroundColor: `${look.accent}14`, padding: "24px 52px 20px 32px" }}>
          <h1 style={{ fontFamily: heading, fontSize: "34px", lineHeight: 1.15, fontWeight: 700 }}>{p.name || "Your Name"}</h1>
          {p.title && <p style={{ fontSize: "16px", color: look.accent, marginTop: "2px" }}>{p.title}</p>}
          <div style={{ display: "flex", flexWrap: "wrap", columnGap: "18px", rowGap: "1px", marginTop: "10px", fontSize: "12px", color: look.soft }}>
            {contactItems(data).map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>
      </div>
      <div style={{ padding: "0 52px 40px" }}>
        {wide.map(block)}
        {pairs.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: right.length ? "minmax(0, 1fr) minmax(0, 1fr)" : "minmax(0, 1fr)", columnGap: "36px" }}>
            <div>{left.map(block)}</div>
            {right.length > 0 && <div>{right.map(block)}</div>}
          </div>
        )}
        {refs.map(block)}
      </div>
    </div>
  );
};
