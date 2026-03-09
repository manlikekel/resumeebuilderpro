import { ResumeData, ResumeCustomization } from "@/types/resume";
import { User, Briefcase, GraduationCap, Wrench, FolderGit, Award, Users } from "lucide-react";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const RetroTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;
  const pc = customization?.primaryColor || "#8d6e63";
  const tc = customization?.textColor || "#3e2723";
  const bg = customization?.backgroundColor || "#fdf6ec";
  const hf = customization?.headingFont || "'Courier New', 'Courier', monospace";
  const bf = customization?.bodyFont || "'Courier New', 'Courier', monospace";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box", padding: "44px 50px" }}>
      <div style={{ border: `3px double ${pc}`, padding: "20px 24px", marginBottom: "20px", textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "16px", marginBottom: "8px" }}>
          {personal.photo && <img src={personal.photo} alt="" style={{ width: "64px", height: "64px", borderRadius: "50%", objectFit: "cover", border: `2px solid ${pc}`, flexShrink: 0 }} />}
          <div>
            <h1 style={{ fontFamily: hf, fontSize: "28px", fontWeight: "700", margin: "0", letterSpacing: "2px", textTransform: "uppercase" }}>{personal.name || "YOUR NAME"}</h1>
            {personal.title && <p style={{ fontSize: "12px", color: pc, letterSpacing: "3px", textTransform: "uppercase" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ fontSize: "9.5px", color: pc, display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>| {personal.phone}</span>}
          {personal.location && <span>| {personal.location}</span>}
          {personal.website && <span>| {personal.website}</span>}
        </div>
      </div>

      {personal.summary && (
        <div style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: `1px dashed ${pc}`, paddingBottom: "4px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <User size={11} strokeWidth={2.5} /> ~ About ~
          </h2>
          <p style={{ fontSize: "10.5px", lineHeight: "1.7", color: customization?.textColor ? tc : "#5d4037" }}>{personal.summary}</p>
        </div>
      )}
      {experience.length > 0 && (
        <div style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: `1px dashed ${pc}`, paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Briefcase size={11} strokeWidth={2.5} /> ~ Experience ~
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <p style={{ fontSize: "11.5px", fontWeight: "700" }}>{exp.position}</p>
                <span style={{ fontSize: "9.5px", color: pc }}>{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
              </div>
              <p style={{ fontSize: "10.5px", color: pc, marginBottom: "4px" }}>{exp.company}</p>
              {exp.description && <p style={{ fontSize: "10px", lineHeight: "1.6", color: customization?.textColor ? tc : "#5d4037", whiteSpace: "pre-line" }}>{exp.description}</p>}
            </div>
          ))}
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        <div>
          {education.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: `1px dashed ${pc}`, paddingBottom: "4px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                <GraduationCap size={11} strokeWidth={2.5} /> ~ Education ~
              </h2>
              {education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: "8px" }}>
                  <p style={{ fontSize: "10.5px", fontWeight: "700" }}>{edu.school}</p>
                  <p style={{ fontSize: "10px", color: customization?.textColor ? tc : "#5d4037" }}>{edu.degree}{edu.field ? `, ${edu.field}` : ""}</p>
                  <p style={{ fontSize: "9.5px", color: pc }}>{edu.startDate} — {edu.endDate}</p>
                </div>
              ))}
            </div>
          )}
          {projects.length > 0 && (
            <div>
              <h2 style={{ fontFamily: hf, fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: `1px dashed ${pc}`, paddingBottom: "4px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                <FolderGit size={11} strokeWidth={2.5} /> ~ Projects ~
              </h2>
              {projects.map((p) => (
                <div key={p.id} style={{ marginBottom: "8px" }}>
                  <p style={{ fontSize: "10.5px", fontWeight: "700" }}>» {p.name}</p>
                  <p style={{ fontSize: "9.5px", color: customization?.textColor ? tc : "#5d4037", lineHeight: "1.5" }}>{p.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          {skills.length > 0 && (
            <div>
              <h2 style={{ fontFamily: hf, fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: `1px dashed ${pc}`, paddingBottom: "4px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                <Wrench size={11} strokeWidth={2.5} /> ~ Skills ~
              </h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {skills.map((s) => (
                  <span key={s.id} style={{ border: `1px solid ${pc}`, fontSize: "9px", padding: "3px 8px", color: tc }}>[ {s.name} ]</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      {certifications.length > 0 && (
        <div style={{ marginTop: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: `1px dashed ${pc}`, paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Award size={11} strokeWidth={2.5} /> ~ Certifications ~
          </h2>
          {certifications.map((cert) => (
            <div key={cert.id} style={{ marginBottom: "8px" }}>
              <p style={{ fontSize: "10.5px", fontWeight: "700" }}>» {cert.name}</p>
              <p style={{ fontSize: "9.5px", color: pc }}>{cert.issuer} • {cert.date}</p>
            </div>
          ))}
        </div>
      )}
      {references.length > 0 && (
        <div style={{ marginTop: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: `1px dashed ${pc}`, paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Users size={11} strokeWidth={2.5} /> ~ References ~
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            {references.map((ref) => (
              <div key={ref.id} style={{ border: `1px solid ${pc}`, padding: "8px" }}>
                <p style={{ fontSize: "10px", fontWeight: "700" }}>{ref.name}</p>
                <p style={{ fontSize: "9px", color: customization?.textColor ? tc : "#5d4037" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                {ref.email && <p style={{ fontSize: "9px", color: pc }}>{ref.email}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
