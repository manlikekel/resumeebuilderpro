import { ResumeData, ResumeCustomization } from "@/types/resume";
import { User, Briefcase, GraduationCap, Wrench, FolderGit, Award, Users } from "lucide-react";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const ArtisticTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;
  const pc = customization?.primaryColor || "#6c3483";
  const tc = customization?.textColor || "#333";
  const bg = customization?.backgroundColor || "#fff";
  const hf = customization?.headingFont || "'Trebuchet MS', 'Gill Sans', sans-serif";
  const bf = customization?.bodyFont || "'Trebuchet MS', 'Gill Sans', sans-serif";
  const accentLight = pc + "30";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box", display: "flex" }}>
      <div style={{ width: "240px", backgroundColor: pc, color: "#fff", padding: "36px 24px", flexShrink: 0 }}>
        {personal.photo && <img src={personal.photo} alt="" style={{ width: "100px", height: "100px", borderRadius: "50%", objectFit: "cover", margin: "0 auto 16px", display: "block", border: "3px solid rgba(255,255,255,0.3)" }} />}
        <h1 style={{ fontFamily: hf, fontSize: "20px", fontWeight: "700", textAlign: "center", margin: "0 0 4px" }}>{personal.name || "Your Name"}</h1>
        {personal.title && <p style={{ fontSize: "10px", textAlign: "center", color: `${pc}80` !== pc ? "#d2b4de" : "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "20px" }}>{personal.title}</p>}
        <div style={{ fontSize: "9.5px", lineHeight: "1.8", color: "rgba(255,255,255,0.8)", marginBottom: "20px" }}>
          {personal.email && <p>✉ {personal.email}</p>}
          {personal.phone && <p>☎ {personal.phone}</p>}
          {personal.location && <p>📍 {personal.location}</p>}
          {personal.website && <p>🌐 {personal.website}</p>}
        </div>
        {skills.length > 0 && (
          <div style={{ marginBottom: "20px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "10px", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "10px", color: "rgba(255,255,255,0.7)", display: "flex", alignItems: "center", gap: "6px" }}>
              <Wrench size={10} strokeWidth={2.5} /> Skills
            </h2>
            {skills.map((s) => (
              <div key={s.id} style={{ marginBottom: "6px" }}>
                <p style={{ fontSize: "9px", marginBottom: "2px" }}>{s.name}</p>
                <div style={{ height: "3px", backgroundColor: "rgba(255,255,255,0.2)", borderRadius: "2px" }}>
                  <div style={{ height: "3px", backgroundColor: "rgba(255,255,255,0.7)", borderRadius: "2px", width: `${s.level * 20}%` }} />
                </div>
              </div>
            ))}
          </div>
        )}
        {education.length > 0 && (
          <div>
            <h2 style={{ fontFamily: hf, fontSize: "10px", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "10px", color: "rgba(255,255,255,0.7)", display: "flex", alignItems: "center", gap: "6px" }}>
              <GraduationCap size={10} strokeWidth={2.5} /> Education
            </h2>
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "10px", fontWeight: "600" }}>{edu.school}</p>
                <p style={{ fontSize: "9px", color: "rgba(255,255,255,0.6)" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                <p style={{ fontSize: "8.5px", color: "rgba(255,255,255,0.5)" }}>{edu.startDate} — {edu.endDate}</p>
              </div>
            ))}
          </div>
        )}
        {certifications.length > 0 && (
          <div style={{ marginTop: "20px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "10px", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "10px", color: "rgba(255,255,255,0.7)", display: "flex", alignItems: "center", gap: "6px" }}>
              <Award size={10} strokeWidth={2.5} /> Certifications
            </h2>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ marginBottom: "8px" }}>
                <p style={{ fontSize: "9.5px", fontWeight: "600" }}>{cert.name}</p>
                <p style={{ fontSize: "8.5px", color: "rgba(255,255,255,0.6)" }}>{cert.issuer}</p>
                <p style={{ fontSize: "8px", color: "rgba(255,255,255,0.5)" }}>{cert.date}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <div style={{ flex: 1, padding: "36px 32px" }}>
        {personal.summary && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "11px", textTransform: "uppercase", letterSpacing: "2px", color: pc, marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
              <User size={11} strokeWidth={2.5} /> About Me
            </h2>
            <p style={{ fontSize: "10.5px", lineHeight: "1.7", color: customization?.textColor ? tc : "#555" }}>{personal.summary}</p>
          </div>
        )}
        {experience.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "11px", textTransform: "uppercase", letterSpacing: "2px", color: pc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Briefcase size={11} strokeWidth={2.5} /> Experience
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "16px", paddingLeft: "14px", borderLeft: `3px solid ${accentLight}` }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p style={{ fontSize: "12px", fontWeight: "600", color: tc }}>{exp.position}</p>
                  <span style={{ fontSize: "9px", color: customization?.textColor ? tc : "#999" }}>{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
                </div>
                <p style={{ fontSize: "10.5px", color: pc, marginBottom: "4px" }}>{exp.company}</p>
                {exp.description && <p style={{ fontSize: "10px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555", whiteSpace: "pre-line" }}>{exp.description}</p>}
              </div>
            ))}
          </div>
        )}
        {projects.length > 0 && (
          <div>
            <h2 style={{ fontFamily: hf, fontSize: "11px", textTransform: "uppercase", letterSpacing: "2px", color: pc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
              <FolderGit size={11} strokeWidth={2.5} /> Projects
            </h2>
            {projects.map((p) => (
              <div key={p.id} style={{ marginBottom: "12px", padding: "10px", backgroundColor: `${pc}10`, borderRadius: "6px" }}>
                <p style={{ fontSize: "11px", fontWeight: "600", color: pc }}>{p.name}</p>
                <p style={{ fontSize: "9.5px", color: customization?.textColor ? tc : "#555", lineHeight: "1.5" }}>{p.description}</p>
                {p.technologies && <p style={{ fontSize: "9px", color: pc, marginTop: "2px" }}>{p.technologies}</p>}
              </div>
            ))}
          </div>
        )}
        {references.length > 0 && (
          <div style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "11px", textTransform: "uppercase", letterSpacing: "2px", color: pc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Users size={11} strokeWidth={2.5} /> References
            </h2>
            {references.map((ref) => (
              <div key={ref.id} style={{ marginBottom: "12px", padding: "10px", backgroundColor: `${pc}10`, borderRadius: "6px" }}>
                <p style={{ fontSize: "10.5px", fontWeight: "600", color: pc }}>{ref.name}</p>
                <p style={{ fontSize: "9.5px", color: customization?.textColor ? tc : "#555" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                {ref.email && <p style={{ fontSize: "9px", color: pc }}>{ref.email}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
