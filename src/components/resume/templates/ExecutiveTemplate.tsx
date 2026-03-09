import { ResumeData } from "@/types/resume";

interface Props {
  data: ResumeData;
}

export const ExecutiveTemplate = ({ data }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;
  
  return (
    <div
      style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        color: "#1a1a1a",
        backgroundColor: "#ffffff",
        width: "794px",
        minHeight: "1123px",
        boxSizing: "border-box",
      }}
    >
      {/* Header */}
      <div style={{ backgroundColor: "#1c2536", padding: "40px 56px", color: "white" }}>
        <div style={{ borderBottom: "1px solid rgba(212, 175, 55, 0.3)", paddingBottom: "16px", marginBottom: "16px", display: "flex", alignItems: "center", gap: "20px" }}>
          {personal.photo && (
            <img src={personal.photo} alt="" style={{ width: "76px", height: "76px", borderRadius: "50%", objectFit: "cover", border: "2px solid #d4af37", flexShrink: 0 }} />
          )}
          <div>
          <h1 style={{ fontSize: "32px", fontWeight: "700", color: "#ffffff", letterSpacing: "1px", margin: "0 0 6px" }}>
            {personal.name || "Your Name"}
          </h1>
          {personal.title && (
            <p style={{ fontSize: "14px", color: "#d4af37", letterSpacing: "2px", textTransform: "uppercase", fontWeight: "400" }}>
              {personal.title}
            </p>
          )}
          </div>
        </div>
        <div style={{ display: "flex", gap: "24px", fontSize: "11px", color: "#94a3b8", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
          {personal.website && <span>{personal.website}</span>}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "36px 56px" }}>
        {/* Summary */}
        {personal.summary && (
          <div style={{ marginBottom: "28px" }}>
            <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2.5px", color: "#d4af37", marginBottom: "10px" }}>
              Executive Summary
            </h2>
            <div style={{ height: "1px", backgroundColor: "#e2e8f0", marginBottom: "12px" }} />
            <p style={{ fontSize: "11.5px", lineHeight: "1.8", color: "#444", fontStyle: "italic" }}>{personal.summary}</p>
          </div>
        )}

        {/* Two columns: Experience + Education/Skills */}
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "36px" }}>
          {/* Experience */}
          <div>
            <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2.5px", color: "#d4af37", marginBottom: "10px" }}>
              Professional Experience
            </h2>
            <div style={{ height: "1px", backgroundColor: "#e2e8f0", marginBottom: "16px" }} />
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "2px" }}>
                  <p style={{ fontSize: "13px", fontWeight: "700", color: "#1c2536" }}>{exp.position}</p>
                  <span style={{ fontSize: "10px", color: "#94a3b8" }}>{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
                </div>
                <p style={{ fontSize: "11px", color: "#d4af37", fontWeight: "600", marginBottom: "6px" }}>{exp.company}</p>
                {exp.description && (
                  <p style={{ fontSize: "10.5px", lineHeight: "1.6", color: "#555", whiteSpace: "pre-line" }}>
                    {exp.description}
                  </p>
                )}
              </div>
            ))}

            {/* Projects */}
            {projects.length > 0 && (
              <div style={{ marginTop: "20px" }}>
                <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2.5px", color: "#d4af37", marginBottom: "10px" }}>
                  Key Projects
                </h2>
                <div style={{ height: "1px", backgroundColor: "#e2e8f0", marginBottom: "16px" }} />
                {projects.map((proj) => (
                  <div key={proj.id} style={{ marginBottom: "14px" }}>
                    <p style={{ fontSize: "12px", fontWeight: "600", color: "#1c2536" }}>{proj.name}</p>
                    <p style={{ fontSize: "10.5px", lineHeight: "1.5", color: "#555" }}>{proj.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right column: Education + Skills */}
          <div>
            {education.length > 0 && (
              <div style={{ marginBottom: "24px" }}>
                <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2.5px", color: "#d4af37", marginBottom: "10px" }}>
                  Education
                </h2>
                <div style={{ height: "1px", backgroundColor: "#e2e8f0", marginBottom: "16px" }} />
                {education.map((edu) => (
                  <div key={edu.id} style={{ marginBottom: "14px" }}>
                    <p style={{ fontSize: "12px", fontWeight: "600", color: "#1c2536" }}>{edu.school}</p>
                    <p style={{ fontSize: "11px", color: "#555" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                    <p style={{ fontSize: "10px", color: "#94a3b8" }}>{edu.startDate} — {edu.endDate}</p>
                    {edu.gpa && <p style={{ fontSize: "10px", color: "#d4af37" }}>GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            )}

            {skills.length > 0 && (
              <div>
                <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2.5px", color: "#d4af37", marginBottom: "10px" }}>
                  Core Competencies
                </h2>
                <div style={{ height: "1px", backgroundColor: "#e2e8f0", marginBottom: "16px" }} />
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {skills.map((skill) => (
                    <span
                      key={skill.id}
                      style={{
                        border: "1px solid #d4af37",
                        color: "#1c2536",
                        fontSize: "9.5px",
                        padding: "3px 8px",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {certifications.length > 0 && (
              <div style={{ marginTop: "20px" }}>
                <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2.5px", color: "#d4af37", marginBottom: "10px" }}>Certifications</h2>
                <div style={{ height: "1px", backgroundColor: "#e2e8f0", marginBottom: "16px" }} />
                {certifications.map((cert) => (
                  <div key={cert.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "11px", fontWeight: "600", color: "#1c2536" }}>{cert.name}</p>
                    <p style={{ fontSize: "10px", color: "#d4af37" }}>{cert.issuer} • {cert.date}</p>
                    {cert.credentialId && <p style={{ fontSize: "9.5px", color: "#94a3b8" }}>ID: {cert.credentialId}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* References */}
        {references.length > 0 && (
          <div style={{ marginTop: "24px" }}>
            <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2.5px", color: "#d4af37", marginBottom: "10px" }}>References</h2>
            <div style={{ height: "1px", backgroundColor: "#e2e8f0", marginBottom: "16px" }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {references.map((ref) => (
                <div key={ref.id}>
                  <p style={{ fontSize: "11px", fontWeight: "600", color: "#1c2536" }}>{ref.name}</p>
                  <p style={{ fontSize: "10px", color: "#555" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                  {ref.relationship && <p style={{ fontSize: "9.5px", color: "#d4af37", fontStyle: "italic" }}>{ref.relationship}</p>}
                  {ref.email && <p style={{ fontSize: "9.5px", color: "#94a3b8" }}>{ref.email}</p>}
                  {ref.phone && <p style={{ fontSize: "9.5px", color: "#94a3b8" }}>{ref.phone}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};