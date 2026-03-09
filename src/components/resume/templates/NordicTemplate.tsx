import { ResumeData, ResumeCustomization } from "@/types/resume";
import { Briefcase, GraduationCap, Wrench, FolderGit, Award, Users } from "lucide-react";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const NordicTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;
  const pc = customization?.primaryColor || "#3498db";
  const tc = customization?.textColor || "#2c3e50";
  const bg = customization?.backgroundColor || "#f9fafb";
  const hf = customization?.headingFont || "'Helvetica Neue', 'Arial', sans-serif";
  const bf = customization?.bodyFont || "'Helvetica Neue', 'Arial', sans-serif";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box", padding: "50px 56px" }}>
      <div style={{ marginBottom: "30px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "12px" }}>
          {personal.photo && <img src={personal.photo} alt="" style={{ width: "60px", height: "60px", borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />}
          <div>
            <h1 style={{ fontFamily: hf, fontSize: "28px", fontWeight: "300", color: tc, margin: "0", letterSpacing: "1px" }}>{personal.name || "Your Name"}</h1>
            {personal.title && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#7f8c8d", fontWeight: "300", letterSpacing: "1.5px", textTransform: "uppercase" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ width: "40px", height: "2px", backgroundColor: pc, marginBottom: "10px" }} />
        <div style={{ display: "flex", gap: "16px", fontSize: "10px", color: customization?.textColor ? tc : "#95a5a6", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.website && <span>{personal.website}</span>}
        </div>
      </div>

      {personal.summary && (
        <div style={{ marginBottom: "28px" }}>
          <p style={{ fontSize: "11px", lineHeight: "1.8", color: customization?.textColor ? tc : "#7f8c8d", fontWeight: "300" }}>{personal.summary}</p>
        </div>
      )}
      {experience.length > 0 && (
        <div style={{ marginBottom: "28px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "10px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "14px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Briefcase size={10} strokeWidth={2.5} /> Experience
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: "18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <p style={{ fontSize: "12.5px", fontWeight: "500", color: tc }}>{exp.position}</p>
                <span style={{ fontSize: "9.5px", color: customization?.textColor ? tc : "#bdc3c7" }}>{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
              </div>
              <p style={{ fontSize: "10.5px", color: pc, fontWeight: "400", marginBottom: "6px" }}>{exp.company}</p>
              {exp.description && <p style={{ fontSize: "10px", lineHeight: "1.7", color: customization?.textColor ? tc : "#7f8c8d", fontWeight: "300", whiteSpace: "pre-line" }}>{exp.description}</p>}
            </div>
          ))}
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>
        <div>
          {education.length > 0 && (
            <div style={{ marginBottom: "24px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "10px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
                <GraduationCap size={10} strokeWidth={2.5} /> Education
              </h2>
              {education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: "12px" }}>
                  <p style={{ fontSize: "11px", fontWeight: "500", color: tc }}>{edu.school}</p>
                  <p style={{ fontSize: "10px", color: customization?.textColor ? tc : "#7f8c8d", fontWeight: "300" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                  <p style={{ fontSize: "9.5px", color: customization?.textColor ? tc : "#bdc3c7" }}>{edu.startDate} — {edu.endDate}</p>
                </div>
              ))}
            </div>
          )}
          {projects.length > 0 && (
            <div>
              <h2 style={{ fontFamily: hf, fontSize: "10px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
                <FolderGit size={10} strokeWidth={2.5} /> Projects
              </h2>
              {projects.map((p) => (
                <div key={p.id} style={{ marginBottom: "10px" }}>
                  <p style={{ fontSize: "10.5px", fontWeight: "500", color: tc }}>{p.name}</p>
                  <p style={{ fontSize: "9.5px", color: customization?.textColor ? tc : "#7f8c8d", fontWeight: "300", lineHeight: "1.5" }}>{p.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          {skills.length > 0 && (
            <div>
              <h2 style={{ fontFamily: hf, fontSize: "10px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
                <Wrench size={10} strokeWidth={2.5} /> Skills
              </h2>
              {skills.map((s) => (
                <div key={s.id} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                  <span style={{ fontSize: "10px", color: tc, fontWeight: "300", minWidth: "100px" }}>{s.name}</span>
                  <div style={{ flex: 1, display: "flex", gap: "3px" }}>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} style={{ width: "16px", height: "3px", borderRadius: "1px", backgroundColor: i <= s.level ? pc : `${pc}20` }} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        {certifications.length > 0 && (
          <div style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "10px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Award size={10} strokeWidth={2.5} /> Certifications
            </h2>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "10.5px", fontWeight: "500", color: tc }}>{cert.name}</p>
                <p style={{ fontSize: "9.5px", color: pc, fontWeight: "300" }}>{cert.issuer} • {cert.date}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      {references.length > 0 && (
        <div style={{ marginTop: "28px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "10px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Users size={10} strokeWidth={2.5} /> References
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            {references.map((ref) => (
              <div key={ref.id}>
                <p style={{ fontSize: "10.5px", fontWeight: "500", color: tc }}>{ref.name}</p>
                <p style={{ fontSize: "9.5px", color: customization?.textColor ? tc : "#7f8c8d", fontWeight: "300" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                {ref.email && <p style={{ fontSize: "9.5px", color: pc, fontWeight: "300" }}>{ref.email}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
