import { ResumeData, ResumeCustomization } from "@/types/resume";
import { User, Briefcase, GraduationCap, Wrench, FolderGit, Award, Users } from "lucide-react";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const ClassicTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;
  const pc = customization?.primaryColor || "#1a1a1a";
  const tc = customization?.textColor || "#1a1a1a";
  const bg = customization?.backgroundColor || "#ffffff";
  const hf = customization?.headingFont || "'Georgia', 'Times New Roman', serif";
  const bf = customization?.bodyFont || "'Georgia', 'Times New Roman', serif";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, padding: "48px 56px", width: "794px", minHeight: "1123px", boxSizing: "border-box", lineHeight: "1.5" }}>
      <div style={{ textAlign: "center", marginBottom: "24px", borderBottom: `2px solid ${pc}`, paddingBottom: "16px" }}>
        {personal.photo && <img src={personal.photo} alt="" style={{ width: "72px", height: "72px", borderRadius: "50%", objectFit: "cover", margin: "0 auto 12px", display: "block" }} />}
        <h1 style={{ fontFamily: hf, fontSize: "28px", fontWeight: "bold", letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 4px 0" }}>{personal.name || "Your Name"}</h1>
        {personal.title && <p style={{ fontSize: "14px", color: customization?.textColor ? tc : "#555", marginBottom: "8px", fontStyle: "italic" }}>{personal.title}</p>}
        <div style={{ display: "flex", justifyContent: "center", gap: "16px", fontSize: "11px", color: customization?.textColor ? tc : "#444", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && personal.email && <span>|</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && (personal.email || personal.phone) && <span>|</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.linkedin && (personal.email || personal.phone || personal.location) && <span>|</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
        </div>
      </div>

      {personal.summary && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: `1px solid ${pc}`, paddingBottom: "4px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <User size={12} strokeWidth={2.5} /> Professional Summary
          </h2>
          <p style={{ fontSize: "11px", lineHeight: "1.6", color: customization?.textColor ? tc : "#333" }}>{personal.summary}</p>
        </div>
      )}

      {experience.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: `1px solid ${pc}`, paddingBottom: "4px", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Briefcase size={12} strokeWidth={2.5} /> Experience
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "2px" }}>
                <div>
                  <span style={{ fontSize: "12px", fontWeight: "bold" }}>{exp.position}</span>
                  <span style={{ fontSize: "11px", color: customization?.textColor ? tc : "#555", marginLeft: "6px" }}>— {exp.company}</span>
                </div>
                <span style={{ fontSize: "10px", color: customization?.textColor ? tc : "#666" }}>{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
              </div>
              {exp.description && <p style={{ fontSize: "10.5px", lineHeight: "1.5", color: customization?.textColor ? tc : "#444", marginTop: "4px", whiteSpace: "pre-line" }}>{exp.description}</p>}
            </div>
          ))}
        </div>
      )}

      {education.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: `1px solid ${pc}`, paddingBottom: "4px", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <GraduationCap size={12} strokeWidth={2.5} /> Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: "12px", fontWeight: "bold" }}>{edu.school}</span>
                <span style={{ fontSize: "10px", color: customization?.textColor ? tc : "#666" }}>{edu.startDate} — {edu.endDate}</span>
              </div>
              <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#555" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}{edu.gpa ? ` • GPA: ${edu.gpa}` : ""}</p>
            </div>
          ))}
        </div>
      )}

      {skills.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: `1px solid ${pc}`, paddingBottom: "4px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Wrench size={12} strokeWidth={2.5} /> Skills
          </h2>
          <p style={{ fontSize: "11px", lineHeight: "1.7", color: customization?.textColor ? tc : "#333" }}>{skills.map(s => s.name).join(" • ")}</p>
        </div>
      )}

      {projects.length > 0 && (
        <div>
          <h2 style={{ fontFamily: hf, fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: `1px solid ${pc}`, paddingBottom: "4px", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <FolderGit size={12} strokeWidth={2.5} /> Projects
          </h2>
          {projects.map((proj) => (
            <div key={proj.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: "12px", fontWeight: "bold" }}>{proj.name}</span>
                {proj.url && <span style={{ fontSize: "10px", color: customization?.textColor ? tc : "#666" }}>{proj.url}</span>}
              </div>
              <p style={{ fontSize: "10.5px", lineHeight: "1.5", color: customization?.textColor ? tc : "#444", marginTop: "2px" }}>{proj.description}</p>
              {proj.technologies && <p style={{ fontSize: "10px", color: customization?.textColor ? tc : "#666", fontStyle: "italic" }}>Technologies: {proj.technologies}</p>}
            </div>
          ))}
        </div>
      )}

      {certifications.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: `1px solid ${pc}`, paddingBottom: "4px", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Award size={12} strokeWidth={2.5} /> Certifications
          </h2>
          {certifications.map((cert) => (
            <div key={cert.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: "12px", fontWeight: "bold" }}>{cert.name}</span>
                <span style={{ fontSize: "10px", color: customization?.textColor ? tc : "#666" }}>{cert.date}</span>
              </div>
              <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#555" }}>{cert.issuer}{cert.credentialId ? ` • ID: ${cert.credentialId}` : ""}</p>
            </div>
          ))}
        </div>
      )}

      {references.length > 0 && (
        <div>
          <h2 style={{ fontFamily: hf, fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: `1px solid ${pc}`, paddingBottom: "4px", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Users size={12} strokeWidth={2.5} /> References
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            {references.map((ref) => (
              <div key={ref.id}>
                <p style={{ fontSize: "11px", fontWeight: "bold" }}>{ref.name}</p>
                <p style={{ fontSize: "10.5px", color: customization?.textColor ? tc : "#555" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                {ref.relationship && <p style={{ fontSize: "10px", color: customization?.textColor ? tc : "#777", fontStyle: "italic" }}>{ref.relationship}</p>}
                {ref.email && <p style={{ fontSize: "10px", color: customization?.textColor ? tc : "#666" }}>{ref.email}</p>}
                {ref.phone && <p style={{ fontSize: "10px", color: customization?.textColor ? tc : "#666" }}>{ref.phone}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
