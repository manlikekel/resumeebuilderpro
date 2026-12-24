import { ResumeCustomization, ResumeData } from "@/types/resume";
import { Look, Photo, contactItems, sections } from "./kit";

/** Work history leads; a pale side column on the right holds the quick facts. */
export const AtlasTemplate = ({ data, customization: c }: { data: ResumeData; customization?: ResumeCustomization }) => {
  const heading = c?.headingFont || "'Resume Source Sans', sans-serif";
  const main: Look = { ink: c?.textColor || "#1c2430", soft: c?.textColor || "#5a6575", accent: c?.primaryColor || "#1f4e8c", heading, size: 13.5, leading: 1.5 };
  const side: Look = { ...main, size: 13, stacked: true };
  const { personal: p } = data;
  const h2 = { fontFamily: heading, fontSize: "18px", fontWeight: 700, color: main.accent, lineHeight: 1.3, marginBottom: "8px" } as const;
  const contact = contactItems(data);
  return (
    <div style={{ fontFamily: c?.bodyFont || "'Resume Source Sans', sans-serif", color: main.ink, backgroundColor: c?.backgroundColor || "#ffffff", width: "794px", minHeight: "1123px", boxSizing: "border-box", display: "flex" }}>
      <div style={{ flex: 1, minWidth: 0, padding: "52px 36px 40px 52px" }}>
        <div style={{ marginBottom: "28px" }}>
          <h1 style={{ fontFamily: heading, fontSize: "42px", lineHeight: 1.05, fontWeight: 700, letterSpacing: "-0.8px" }}>{p.name || "Your Name"}</h1>
          {p.title && <p style={{ fontSize: "18px", color: main.soft, marginTop: "6px" }}>{p.title}</p>}
          <div style={{ width: "56px", height: "4px", backgroundColor: main.accent, marginTop: "16px" }} />
        </div>
        {sections(data, main, ["summary", "experience", "projects", "references"]).map((s) => (
          <div key={s.key} data-section={s.key} style={{ marginBottom: "10px" }}><h2 style={h2}>{s.title}</h2><div>{s.body}</div></div>
        ))}
      </div>
      <div style={{ width: "244px", flexShrink: 0, boxSizing: "border-box", backgroundColor: `${main.accent}12`, padding: "52px 28px 40px" }}>
        <Photo src={p.photo} size={120} radius="8px" style={{ marginBottom: "24px" }} />
        {contact.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={h2}>Contact</h2>
            {contact.map((t) => <p key={t} style={{ fontSize: "13px", lineHeight: 1.6, wordBreak: "break-word" }}>{t}</p>)}
          </div>
        )}
        {sections(data, side, ["licences", "skills", "education", "certifications", "languages"], { skillLines: true }).map((s) => (
          <div key={s.key} data-section={s.key} style={{ marginBottom: "10px" }}><h2 style={h2}>{s.title}</h2><div>{s.body}</div></div>
        ))}
      </div>
    </div>
  );
};
