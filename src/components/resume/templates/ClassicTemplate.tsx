import { ResumeData } from "@/types/resume";

interface Props {
  data: ResumeData;
}

export const ClassicTemplate = ({ data }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;
  
  return (
    <div
      style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        color: "#1a1a1a",
        backgroundColor: "#ffffff",
        padding: "48px 56px",
        width: "794px",
        minHeight: "1123px",
        boxSizing: "border-box",
        lineHeight: "1.5",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "24px", borderBottom: "2px solid #1a1a1a", paddingBottom: "16px" }}>
        {personal.photo && (
          <img src={personal.photo} alt="" style={{ width: "72px", height: "72px", borderRadius: "50%", objectFit: "cover", margin: "0 auto 12px", display: "block" }} />
        )}
        <h1 style={{ fontSize: "28px", fontWeight: "bold", letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 4px 0" }}>
          {personal.name || "Your Name"}
        </h1>
        {personal.title && (
          <p style={{ fontSize: "14px", color: "#555", marginBottom: "8px", fontStyle: "italic" }}>{personal.title}</p>
        )}
        <div style={{ display: "flex", justifyContent: "center", gap: "16px", fontSize: "11px", color: "#444", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && personal.email && <span>|</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && (personal.email || personal.phone) && <span>|</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.linkedin && (personal.email || personal.phone || personal.location) && <span>|</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
        </div>
      </div>

      {/* Summary */}
      {personal.summary && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: "1px solid #1a1a1a", paddingBottom: "4px", marginBottom: "8px" }}>
            Professional Summary
          </h2>
          <p style={{ fontSize: "11px", lineHeight: "1.6", color: "#333" }}>{personal.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: "1px solid #1a1a1a", paddingBottom: "4px", marginBottom: "12px" }}>
            Experience
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "2px" }}>
                <div>
                  <span style={{ fontSize: "12px", fontWeight: "bold" }}>{exp.position}</span>
                  <span style={{ fontSize: "11px", color: "#555", marginLeft: "6px" }}>— {exp.company}</span>
                </div>
                <span style={{ fontSize: "10px", color: "#666" }}>
                  {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                </span>
              </div>
              {exp.description && (
                <p style={{ fontSize: "10.5px", lineHeight: "1.5", color: "#444", marginTop: "4px", whiteSpace: "pre-line" }}>
                  {exp.description}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: "1px solid #1a1a1a", paddingBottom: "4px", marginBottom: "12px" }}>
            Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <span style={{ fontSize: "12px", fontWeight: "bold" }}>{edu.school}</span>
                </div>
                <span style={{ fontSize: "10px", color: "#666" }}>{edu.startDate} — {edu.endDate}</span>
              </div>
              <p style={{ fontSize: "11px", color: "#555" }}>
                {edu.degree}{edu.field ? ` in ${edu.field}` : ""}
                {edu.gpa ? ` • GPA: ${edu.gpa}` : ""}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: "1px solid #1a1a1a", paddingBottom: "4px", marginBottom: "8px" }}>
            Skills
          </h2>
          <p style={{ fontSize: "11px", lineHeight: "1.7", color: "#333" }}>
            {skills.map(s => s.name).join(" • ")}
          </p>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div>
          <h2 style={{ fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: "1px solid #1a1a1a", paddingBottom: "4px", marginBottom: "12px" }}>
            Projects
          </h2>
          {projects.map((proj) => (
            <div key={proj.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: "12px", fontWeight: "bold" }}>{proj.name}</span>
                {proj.url && <span style={{ fontSize: "10px", color: "#666" }}>{proj.url}</span>}
              </div>
              <p style={{ fontSize: "10.5px", lineHeight: "1.5", color: "#444", marginTop: "2px" }}>{proj.description}</p>
              {proj.technologies && <p style={{ fontSize: "10px", color: "#666", fontStyle: "italic" }}>Technologies: {proj.technologies}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: "1px solid #1a1a1a", paddingBottom: "4px", marginBottom: "12px" }}>
            Certifications
          </h2>
          {certifications.map((cert) => (
            <div key={cert.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: "12px", fontWeight: "bold" }}>{cert.name}</span>
                <span style={{ fontSize: "10px", color: "#666" }}>{cert.date}</span>
              </div>
              <p style={{ fontSize: "11px", color: "#555" }}>
                {cert.issuer}{cert.credentialId ? ` • ID: ${cert.credentialId}` : ""}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* References */}
      {references.length > 0 && (
        <div>
          <h2 style={{ fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: "1px solid #1a1a1a", paddingBottom: "4px", marginBottom: "12px" }}>
            References
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            {references.map((ref) => (
              <div key={ref.id}>
                <p style={{ fontSize: "11px", fontWeight: "bold" }}>{ref.name}</p>
                <p style={{ fontSize: "10.5px", color: "#555" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                {ref.relationship && <p style={{ fontSize: "10px", color: "#777", fontStyle: "italic" }}>{ref.relationship}</p>}
                {ref.email && <p style={{ fontSize: "10px", color: "#666" }}>{ref.email}</p>}
                {ref.phone && <p style={{ fontSize: "10px", color: "#666" }}>{ref.phone}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};