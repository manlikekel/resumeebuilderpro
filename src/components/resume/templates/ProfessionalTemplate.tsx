import { ResumeData, ResumeCustomization } from "@/types/resume";
import { User, Briefcase, GraduationCap, Wrench, FolderGit, Award, Users } from "lucide-react";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const ProfessionalTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;
  const pc = customization?.primaryColor || "#2563eb";
  const tc = customization?.textColor || "#2d2d2d";
  const bg = customization?.backgroundColor || "#fff";
  const hf = customization?.headingFont || "'Calibri', 'Helvetica Neue', sans-serif";
  const bf = customization?.bodyFont || "'Calibri', 'Helvetica Neue', sans-serif";
  const heading = customization?.primaryColor ? pc : "#1e3a5f";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box" }}>
      <div style={{ padding: "40px 50px 24px", borderBottom: `3px solid ${pc}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          {personal.photo && <img src={personal.photo} alt="" style={{ width: "70px", height: "70px", borderRadius: "50%", objectFit: "cover", border: `2px solid ${pc}`, flexShrink: 0 }} />}
          <div>
            <h1 style={{ fontFamily: hf, fontSize: "30px", fontWeight: "700", color: heading, margin: "0 0 4px" }}>{personal.name || "Your Name"}</h1>
            {personal.title && <p style={{ fontSize: "15px", color: pc, fontWeight: "500" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ display: "flex", gap: "20px", fontSize: "11px", color: customization?.textColor ? tc : "#555", marginTop: "12px", flexWrap: "wrap" }}>
          {personal.email && <span>✉ {personal.email}</span>}
          {personal.phone && <span>☎ {personal.phone}</span>}
          {personal.location && <span>📍 {personal.location}</span>}
          {personal.website && <span>🌐 {personal.website}</span>}
          {personal.linkedin && <span>🔗 {personal.linkedin}</span>}
        </div>
      </div>
      <div style={{ padding: "24px 50px" }}>
        {personal.summary && (
          <div style={{ marginBottom: "20px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", color: heading, borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
              <User size={13} strokeWidth={2.5} /> Professional Summary
            </h2>
            <p style={{ fontSize: "11px", lineHeight: "1.7", color: customization?.textColor ? tc : "#444" }}>{personal.summary}</p>
          </div>
        )}
        {experience.length > 0 && (
          <div style={{ marginBottom: "20px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", color: heading, borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Briefcase size={13} strokeWidth={2.5} /> Experience
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p style={{ fontSize: "12px", fontWeight: "700", color: heading }}>{exp.position}</p>
                  <span style={{ fontSize: "10px", color: "#888" }}>{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
                </div>
                <p style={{ fontSize: "11px", color: pc, fontWeight: "500", marginBottom: "4px" }}>{exp.company}</p>
                {exp.description && <p style={{ fontSize: "10.5px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555", whiteSpace: "pre-line" }}>{exp.description}</p>}
              </div>
            ))}
          </div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          <div>
            {education.length > 0 && (
              <div style={{ marginBottom: "20px" }}>
                <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", color: heading, borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <GraduationCap size={13} strokeWidth={2.5} /> Education
                </h2>
                {education.map((edu) => (
                  <div key={edu.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "11px", fontWeight: "600", color: heading }}>{edu.school}</p>
                    <p style={{ fontSize: "10.5px", color: customization?.textColor ? tc : "#555" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                    <p style={{ fontSize: "10px", color: "#888" }}>{edu.startDate} — {edu.endDate}{edu.gpa ? ` | GPA: ${edu.gpa}` : ""}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {skills.length > 0 && (
              <div style={{ marginBottom: "20px" }}>
                <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", color: heading, borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Wrench size={13} strokeWidth={2.5} /> Skills
                </h2>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                  {skills.map((s) => (
                    <span key={s.id} style={{ backgroundColor: pc + "15", color: pc, fontSize: "9.5px", padding: "3px 8px", borderRadius: "3px" }}>{s.name}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        {projects.length > 0 && (
          <div>
            <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", color: heading, borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <FolderGit size={13} strokeWidth={2.5} /> Projects
            </h2>
            {projects.map((p) => (
              <div key={p.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "11px", fontWeight: "600", color: heading }}>{p.name}</p>
                <p style={{ fontSize: "10.5px", color: customization?.textColor ? tc : "#555", lineHeight: "1.5" }}>{p.description}</p>
              </div>
            ))}
          </div>
        )}
        {certifications.length > 0 && (
          <div style={{ marginTop: "20px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", color: heading, borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Award size={13} strokeWidth={2.5} /> Certifications
            </h2>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ marginBottom: "8px" }}>
                <p style={{ fontSize: "11px", fontWeight: "600", color: heading }}>{cert.name}</p>
                <p style={{ fontSize: "10px", color: pc }}>{cert.issuer} • {cert.date}</p>
              </div>
            ))}
          </div>
        )}
        {references.length > 0 && (
          <div style={{ marginTop: "20px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", color: heading, borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Users size={13} strokeWidth={2.5} /> References
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {references.map((ref) => (
                <div key={ref.id}>
                  <p style={{ fontSize: "11px", fontWeight: "600", color: heading }}>{ref.name}</p>
                  <p style={{ fontSize: "10px", color: customization?.textColor ? tc : "#555" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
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
