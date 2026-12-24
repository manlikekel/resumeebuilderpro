import { ResumeCustomization, ResumeData } from "@/types/resume";
import { Look, Photo, contactItems, sections } from "./kit";

/** Section names in a left rail, content in one clean column. */
export const FlagshipTemplate = ({ data, customization: c }: { data: ResumeData; customization?: ResumeCustomization }) => {
  const heading = c?.headingFont || "'Resume Inter', sans-serif";
  const look: Look = { ink: c?.textColor || "#17211d", soft: c?.textColor || "#5c6963", accent: c?.primaryColor || "#0f5a47", heading, size: 13, leading: 1.6 };
  const { personal: p } = data;
  return (
    <div style={{ fontFamily: c?.bodyFont || "'Resume Inter', sans-serif", color: look.ink, backgroundColor: c?.backgroundColor || "#ffffff", width: "794px", minHeight: "1123px", boxSizing: "border-box", padding: "56px 56px 40px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: "28px", alignItems: "flex-start", marginBottom: "34px" }}>
        <div>
          <h1 style={{ fontFamily: heading, fontSize: "40px", lineHeight: 1.1, fontWeight: 700, letterSpacing: "-1.2px" }}>{p.name || "Your Name"}</h1>
          {p.title && <p style={{ fontSize: "17px", color: look.accent, marginTop: "8px" }}>{p.title}</p>}
          <div style={{ display: "flex", flexWrap: "wrap", columnGap: "20px", rowGap: "2px", marginTop: "14px", fontSize: "12.5px", color: look.soft }}>
            {contactItems(data).map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>
        <Photo src={p.photo} size={92} radius="6px" />
      </div>
      {sections(data, look, ["summary", "experience", "licences", "education", "skills", "certifications", "projects", "languages", "references"]).map((s) => (
        <div key={s.key} data-section={s.key} style={{ display: "grid", gridTemplateColumns: "128px minmax(0, 1fr)", columnGap: "28px", borderTop: `1px solid ${look.accent}40`, paddingTop: "14px", marginBottom: "6px" }}>
          <h2 style={{ fontFamily: heading, fontSize: "13px", fontWeight: 700, color: look.accent, lineHeight: 1.5 }}>{s.title}</h2>
          <div>{s.body}</div>
        </div>
      ))}
    </div>
  );
};
