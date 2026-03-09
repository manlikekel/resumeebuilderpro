import { ResumeData, ResumeCustomization } from "@/types/resume";
import { Briefcase, GraduationCap, Wrench, FolderGit, Award, Users } from "lucide-react";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const BoldTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;
  const pc = customization?.primaryColor || "#ff3e3e";
  const tc = customization?.textColor || "#111";
  const bg = customization?.backgroundColor || "#fff";
  const hf = customization?.headingFont || "'Impact', 'Arial Black', sans-serif";
  const bf = customization?.bodyFont || "'Helvetica Neue', 'Arial', sans-serif";

  return (
    <div style={{ fontFamily: hf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box" }}>
      <div style={{ backgroundColor: tc, padding: "40px 50px", color: bg }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          {personal.photo && <img src={personal.photo} alt="" style={{ width: "72px", height: "72px", borderRadius: "50%", objectFit: "cover", border: `3px solid ${pc}`, flexShrink: 0 }} />}
          <div>
            <h1 style={{ fontSize: "38px", fontWeight: "900", textTransform: "uppercase", letterSpacing: "2px", margin: "0", lineHeight: "1.1" }}>{personal.name || "YOUR NAME"}</h1>
            {personal.title && <p style={{ fontSize: "14px", color: pc, fontWeight: "400", fontFamily: bf, textTransform: "uppercase", letterSpacing: "3px", marginTop: "4px" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ display: "flex", gap: "20px", fontSize: "10px", color: `${bg}aa`, marginTop: "14px", fontFamily: bf, flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.website && <span>{personal.website}</span>}
        </div>
      </div>
      <div style={{ padding: "28px 50px", fontFamily: bf }}>
        {personal.summary && (
          <div style={{ marginBottom: "24px", borderLeft: `4px solid ${pc}`, paddingLeft: "16px" }}>
            <p style={{ fontSize: "11.5px", lineHeight: "1.7", color: customization?.textColor ? tc : "#444" }}>{personal.summary}</p>
          </div>
        )}
        {experience.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "16px", fontWeight: "900", textTransform: "uppercase", color: tc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Briefcase size={16} strokeWidth={3} /> Experience
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <p style={{ fontSize: "13px", fontWeight: "700", color: tc }}>{exp.position}</p>
                  <span style={{ fontSize: "10px", color: pc, fontWeight: "600" }}>{exp.startDate} — {exp.current ? "NOW" : exp.endDate}</span>
                </div>
                <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#666", fontWeight: "500", marginBottom: "4px" }}>{exp.company}</p>
                {exp.description && <p style={{ fontSize: "10.5px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555", whiteSpace: "pre-line" }}>{exp.description}</p>}
              </div>
            ))}
          </div>
        )}
        {skills.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "16px", fontWeight: "900", textTransform: "uppercase", color: tc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Wrench size={16} strokeWidth={3} /> Skills
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {skills.map((s) => (
                <span key={s.id} style={{ backgroundColor: tc, color: bg, fontSize: "9.5px", padding: "4px 10px", fontWeight: "600", textTransform: "uppercase" }}>{s.name}</span>
              ))}
            </div>
          </div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          <div>
            {education.length > 0 && (
              <div>
                <h2 style={{ fontFamily: hf, fontSize: "16px", fontWeight: "900", textTransform: "uppercase", color: tc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <GraduationCap size={16} strokeWidth={3} /> Education
                </h2>
                {education.map((edu) => (
                  <div key={edu.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "11px", fontWeight: "700", color: tc }}>{edu.school}</p>
                    <p style={{ fontSize: "10.5px", color: customization?.textColor ? tc : "#555" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                    <p style={{ fontSize: "10px", color: customization?.textColor ? tc : "#999" }}>{edu.startDate} — {edu.endDate}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {projects.length > 0 && (
              <div>
                <h2 style={{ fontFamily: hf, fontSize: "16px", fontWeight: "900", textTransform: "uppercase", color: tc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <FolderGit size={16} strokeWidth={3} /> Projects
                </h2>
                {projects.map((p) => (
                  <div key={p.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "11px", fontWeight: "700", color: tc }}>{p.name}</p>
                    <p style={{ fontSize: "10px", color: customization?.textColor ? tc : "#555", lineHeight: "1.5" }}>{p.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        {certifications.length > 0 && (
          <div style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "16px", fontWeight: "900", textTransform: "uppercase", color: tc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Award size={16} strokeWidth={3} /> Certifications
            </h2>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ marginBottom: "8px" }}>
                <p style={{ fontSize: "11px", fontWeight: "700", color: tc }}>{cert.name}</p>
                <p style={{ fontSize: "10px", color: pc, fontWeight: "600" }}>{cert.issuer} • {cert.date}</p>
              </div>
            ))}
          </div>
        )}
        {references.length > 0 && (
          <div style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "16px", fontWeight: "900", textTransform: "uppercase", color: tc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Users size={16} strokeWidth={3} /> References
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {references.map((ref) => (
                <div key={ref.id}>
                  <p style={{ fontSize: "11px", fontWeight: "700", color: tc }}>{ref.name}</p>
                  <p style={{ fontSize: "10px", color: customization?.textColor ? tc : "#666" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                  {ref.email && <p style={{ fontSize: "10px", color: pc }}>{ref.email}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
