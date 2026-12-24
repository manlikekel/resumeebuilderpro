import { ResumeCustomization, ResumeData } from "@/types/resume";
import { Look, Photo, contactItems, sections } from "./kit";

/** Engraved-letterhead feel: a centred serif name between fine rules, one column throughout. */
export const SterlingTemplate = ({ data, customization: c }: { data: ResumeData; customization?: ResumeCustomization }) => {
  const heading = c?.headingFont || "'Resume EB Garamond', serif";
  const look: Look = { ink: c?.textColor || "#1b1a22", soft: c?.textColor || "#5b5966", accent: c?.primaryColor || "#5a1f3d", heading, size: 14.5, leading: 1.45 };
  const { personal: p } = data;
  return (
    <div style={{ fontFamily: c?.bodyFont || "'Resume EB Garamond', serif", color: look.ink, backgroundColor: c?.backgroundColor || "#ffffff", width: "794px", minHeight: "1123px", boxSizing: "border-box", padding: "52px 72px 40px" }}>
      <div style={{ textAlign: "center", marginBottom: "26px" }}>
        <Photo src={p.photo} size={84} style={{ margin: "0 auto 14px" }} />
        <h1 style={{ fontFamily: heading, fontSize: "46px", lineHeight: 1.1, fontWeight: 400, letterSpacing: "0.5px" }}>{p.name || "Your Name"}</h1>
        {p.title && <p style={{ fontSize: "18px", fontStyle: "italic", color: look.accent, marginTop: "4px" }}>{p.title}</p>}
        <div style={{ borderTop: `1px solid ${look.accent}`, borderBottom: `1px solid ${look.accent}`, marginTop: "16px", padding: "7px 0", display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: "22px", fontSize: "13.5px" }}>
          {contactItems(data).map((t) => <span key={t}>{t}</span>)}
        </div>
      </div>
      {sections(data, look, ["summary", "experience", "education", "licences", "certifications", "skills", "projects", "languages", "references"]).map((s) => (
        <div key={s.key} data-section={s.key} style={{ marginBottom: "8px" }}>
          <h2 style={{ fontFamily: heading, fontSize: "20px", fontWeight: 400, color: look.accent, lineHeight: 1.3, marginBottom: "6px" }}>{s.title}</h2>
          <div>{s.body}</div>
        </div>
      ))}
    </div>
  );
};
