import { ResumeData, ResumeCustomization } from "@/types/resume";
import { Briefcase, GraduationCap, Wrench, FolderGit, Award, Users } from "lucide-react";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const CompactTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;
  const pc = customization?.primaryColor || "#333";
  const tc = customization?.textColor || "#333";
  const bg = customization?.backgroundColor || "#fff";
  const hf = customization?.headingFont || "'Arial', 'Helvetica', sans-serif";
  const bf = customization?.bodyFont || "'Arial', 'Helvetica', sans-serif";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box", padding: "30px 36px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px", paddingBottom: "10px", borderBottom: `2px solid ${pc}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {personal.photo && <img src={personal.photo} alt="" style={{ width: "48px", height: "48px", borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />}
          <div>
            <h1 style={{ fontFamily: hf, fontSize: "22px", fontWeight: "700", margin: "0", color: tc }}>{personal.name || "Your Name"}</h1>
            {personal.title && <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#666" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ textAlign: "right", fontSize: "9.5px", color: customization?.textColor ? tc : "#555", lineHeight: "1.6" }}>
          {personal.email && <div>{personal.email}</div>}
          {personal.phone && <div>{personal.phone}</div>}
          {personal.location && <div>{personal.location}</div>}
          {personal.website && <div>{personal.website}</div>}
        </div>
      </div>

      {personal.summary && <p style={{ fontSize: "10px", lineHeight: "1.5", color: customization?.textColor ? tc : "#555", marginBottom: "10px" }}>{personal.summary}</p>}

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "16px" }}>
        <div>
          {experience.length > 0 && (
            <div>
              <h2 style={{ fontFamily: hf, fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: tc, borderBottom: `1px solid ${pc}40`, paddingBottom: "3px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                <Briefcase size={10} strokeWidth={2.5} /> Experience
              </h2>
              {experience.map((exp) => (
                <div key={exp.id} style={{ marginBottom: "10px" }}>
                  <p style={{ fontSize: "10px", fontWeight: "700", color: tc }}>{exp.position}</p>
                  <p style={{ fontSize: "9px", color: customization?.textColor ? tc : "#666" }}>{exp.company} | {exp.startDate} — {exp.current ? "Present" : exp.endDate}</p>
                  {exp.description && <p style={{ fontSize: "9px", lineHeight: "1.5", color: customization?.textColor ? tc : "#555", whiteSpace: "pre-line", marginTop: "2px" }}>{exp.description}</p>}
                </div>
              ))}
            </div>
          )}
          {projects.length > 0 && (
            <div style={{ marginTop: "10px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: tc, borderBottom: `1px solid ${pc}40`, paddingBottom: "3px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                <FolderGit size={10} strokeWidth={2.5} /> Projects
              </h2>
              {projects.map((p) => (
                <div key={p.id} style={{ marginBottom: "8px" }}>
                  <p style={{ fontSize: "9.5px", fontWeight: "600", color: tc }}>{p.name}</p>
                  <p style={{ fontSize: "9px", color: customization?.textColor ? tc : "#555", lineHeight: "1.4" }}>{p.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          {education.length > 0 && (
            <div>
              <h2 style={{ fontFamily: hf, fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: tc, borderBottom: `1px solid ${pc}40`, paddingBottom: "3px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                <GraduationCap size={10} strokeWidth={2.5} /> Education
              </h2>
              {education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: "8px" }}>
                  <p style={{ fontSize: "9.5px", fontWeight: "600", color: tc }}>{edu.school}</p>
                  <p style={{ fontSize: "9px", color: customization?.textColor ? tc : "#555" }}>{edu.degree}</p>
                  <p style={{ fontSize: "8.5px", color: customization?.textColor ? tc : "#888" }}>{edu.startDate}–{edu.endDate}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          {skills.length > 0 && (
            <div>
              <h2 style={{ fontFamily: hf, fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: tc, borderBottom: `1px solid ${pc}40`, paddingBottom: "3px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                <Wrench size={10} strokeWidth={2.5} /> Skills
              </h2>
              {skills.map((s) => (
                <p key={s.id} style={{ fontSize: "9px", color: tc, marginBottom: "3px" }}>• {s.name}</p>
              ))}
            </div>
          )}
          {certifications.length > 0 && (
            <div style={{ marginTop: "10px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: tc, borderBottom: `1px solid ${pc}40`, paddingBottom: "3px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                <Award size={10} strokeWidth={2.5} /> Certifications
              </h2>
              {certifications.map((cert) => (
                <div key={cert.id} style={{ marginBottom: "6px" }}>
                  <p style={{ fontSize: "9px", fontWeight: "600", color: tc }}>{cert.name}</p>
                  <p style={{ fontSize: "8.5px", color: customization?.textColor ? tc : "#666" }}>{cert.issuer} • {cert.date}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {references.length > 0 && (
        <div style={{ marginTop: "10px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: tc, borderBottom: `1px solid ${pc}40`, paddingBottom: "3px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
            <Users size={10} strokeWidth={2.5} /> References
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px" }}>
            {references.map((ref) => (
              <div key={ref.id}>
                <p style={{ fontSize: "9px", fontWeight: "600" }}>{ref.name}</p>
                <p style={{ fontSize: "8.5px", color: customization?.textColor ? tc : "#555" }}>{ref.title}</p>
                {ref.email && <p style={{ fontSize: "8.5px", color: customization?.textColor ? tc : "#888" }}>{ref.email}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
