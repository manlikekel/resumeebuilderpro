import { ResumeData, ResumeCustomization } from "@/types/resume";
import { Briefcase, GraduationCap, Wrench, FolderGit, Award, Users } from "lucide-react";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const GradientTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;
  const pc = customization?.primaryColor || "#667eea";
  const tc = customization?.textColor || "#333";
  const bg = customization?.backgroundColor || "#fff";
  const hf = customization?.headingFont || "'Segoe UI', 'Roboto', sans-serif";
  const bf = customization?.bodyFont || "'Segoe UI', 'Roboto', sans-serif";
  const gradient = customization?.primaryColor ? `linear-gradient(135deg, ${pc} 0%, ${pc}cc 100%)` : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box" }}>
      <div style={{ background: gradient, padding: "36px 50px", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          {personal.photo && <img src={personal.photo} alt="" style={{ width: "72px", height: "72px", borderRadius: "50%", objectFit: "cover", border: "3px solid rgba(255,255,255,0.4)", flexShrink: 0 }} />}
          <div>
            <h1 style={{ fontFamily: hf, fontSize: "30px", fontWeight: "700", margin: "0 0 4px" }}>{personal.name || "Your Name"}</h1>
            {personal.title && <p style={{ fontSize: "13px", opacity: 0.9, fontWeight: "300" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ display: "flex", gap: "18px", fontSize: "10px", opacity: 0.85, marginTop: "14px", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.website && <span>{personal.website}</span>}
        </div>
      </div>
      <div style={{ padding: "28px 50px" }}>
        {personal.summary && (
          <div style={{ marginBottom: "22px" }}>
            <p style={{ fontSize: "11px", lineHeight: "1.7", color: customization?.textColor ? tc : "#555" }}>{personal.summary}</p>
          </div>
        )}
        {experience.length > 0 && (
          <div style={{ marginBottom: "22px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Briefcase size={12} strokeWidth={2.5} /> Experience
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "14px", position: "relative", paddingLeft: "16px" }}>
                <div style={{ position: "absolute", left: 0, top: "4px", width: "6px", height: "6px", borderRadius: "50%", background: gradient }} />
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p style={{ fontSize: "12px", fontWeight: "600", color: tc }}>{exp.position}</p>
                  <span style={{ fontSize: "9.5px", color: customization?.textColor ? tc : "#999" }}>{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
                </div>
                <p style={{ fontSize: "10.5px", color: pc, marginBottom: "4px" }}>{exp.company}</p>
                {exp.description && <p style={{ fontSize: "10px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555", whiteSpace: "pre-line" }}>{exp.description}</p>}
              </div>
            ))}
          </div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          <div>
            {education.length > 0 && (
              <div style={{ marginBottom: "18px" }}>
                <h2 style={{ fontFamily: hf, fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <GraduationCap size={12} strokeWidth={2.5} /> Education
                </h2>
                {education.map((edu) => (
                  <div key={edu.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "11px", fontWeight: "600", color: tc }}>{edu.school}</p>
                    <p style={{ fontSize: "10px", color: customization?.textColor ? tc : "#555" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                    <p style={{ fontSize: "9.5px", color: customization?.textColor ? tc : "#999" }}>{edu.startDate} — {edu.endDate}</p>
                  </div>
                ))}
              </div>
            )}
            {projects.length > 0 && (
              <div>
                <h2 style={{ fontFamily: hf, fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <FolderGit size={12} strokeWidth={2.5} /> Projects
                </h2>
                {projects.map((p) => (
                  <div key={p.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "11px", fontWeight: "600", color: tc }}>{p.name}</p>
                    <p style={{ fontSize: "9.5px", color: customization?.textColor ? tc : "#555", lineHeight: "1.5" }}>{p.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {skills.length > 0 && (
              <div>
                <h2 style={{ fontFamily: hf, fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Wrench size={12} strokeWidth={2.5} /> Skills
                </h2>
                {skills.map((s) => (
                  <div key={s.id} style={{ marginBottom: "8px" }}>
                    <span style={{ fontSize: "10px", color: tc }}>{s.name}</span>
                    <div style={{ height: "4px", backgroundColor: "#eee", borderRadius: "2px", marginTop: "3px" }}>
                      <div style={{ height: "4px", borderRadius: "2px", background: gradient, width: `${s.level * 20}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
            {certifications.length > 0 && (
              <div style={{ marginTop: "18px" }}>
                <h2 style={{ fontFamily: hf, fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Award size={12} strokeWidth={2.5} /> Certifications
                </h2>
                {certifications.map((cert) => (
                  <div key={cert.id} style={{ marginBottom: "8px" }}>
                    <p style={{ fontSize: "11px", fontWeight: "600", color: tc }}>{cert.name}</p>
                    <p style={{ fontSize: "9.5px", color: pc }}>{cert.issuer} • {cert.date}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        {references.length > 0 && (
          <div style={{ marginTop: "22px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Users size={12} strokeWidth={2.5} /> References
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {references.map((ref) => (
                <div key={ref.id}>
                  <p style={{ fontSize: "11px", fontWeight: "600", color: tc }}>{ref.name}</p>
                  <p style={{ fontSize: "10px", color: customization?.textColor ? tc : "#555" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                  {ref.email && <p style={{ fontSize: "9.5px", color: pc }}>{ref.email}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
