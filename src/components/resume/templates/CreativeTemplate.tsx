import { ResumeData } from "@/types/resume";

interface Props {
  data: ResumeData;
}

export const CreativeTemplate = ({ data }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;
  
  return (
    <div
      style={{
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
        color: "#1a1a1a",
        backgroundColor: "#ffffff",
        width: "794px",
        minHeight: "1123px",
        boxSizing: "border-box",
      }}
    >
      {/* Hero Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          padding: "40px 56px",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          {personal.photo && (
            <img src={personal.photo} alt="" style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover", border: "3px solid rgba(255,255,255,0.5)", flexShrink: 0 }} />
          )}
          <div>
            <h1 style={{ fontSize: "36px", fontWeight: "800", margin: "0 0 6px 0", letterSpacing: "-0.5px" }}>
              {personal.name || "Your Name"}
            </h1>
            {personal.title && (
              <p style={{ fontSize: "15px", opacity: 0.9, margin: "0 0 16px 0" }}>{personal.title}</p>
            )}
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", fontSize: "12px", opacity: 0.85 }}>
              {personal.email && <span>✉ {personal.email}</span>}
              {personal.phone && <span>✆ {personal.phone}</span>}
              {personal.location && <span>⌖ {personal.location}</span>}
              {personal.linkedin && <span>🔗 {personal.linkedin}</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "36px 56px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>
        {/* Left Column */}
        <div>
          {/* Summary */}
          {personal.summary && (
            <div style={{ marginBottom: "28px" }}>
              <h2 style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: "#667eea", marginBottom: "10px" }}>
                About
              </h2>
              <div style={{ width: "40px", height: "3px", backgroundColor: "#667eea", marginBottom: "10px" }} />
              <p style={{ fontSize: "11px", lineHeight: "1.8", color: "#444" }}>{personal.summary}</p>
            </div>
          )}
          
          {/* Skills */}
          {skills.length > 0 && (
            <div style={{ marginBottom: "28px" }}>
              <h2 style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: "#667eea", marginBottom: "10px" }}>
                Skills
              </h2>
              <div style={{ width: "40px", height: "3px", backgroundColor: "#667eea", marginBottom: "12px" }} />
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {skills.map((skill) => (
                  <span
                    key={skill.id}
                    style={{
                      backgroundColor: "#f0f0ff",
                      color: "#667eea",
                      fontSize: "10px",
                      padding: "4px 10px",
                      borderRadius: "20px",
                      fontWeight: "500",
                    }}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
            <div>
              <h2 style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: "#667eea", marginBottom: "10px" }}>
                Education
              </h2>
              <div style={{ width: "40px", height: "3px", backgroundColor: "#667eea", marginBottom: "12px" }} />
              {education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: "12px" }}>
                  <p style={{ fontSize: "12px", fontWeight: "600" }}>{edu.school}</p>
                  <p style={{ fontSize: "11px", color: "#666" }}>{edu.degree}{edu.field ? ` • ${edu.field}` : ""}</p>
                  <p style={{ fontSize: "10px", color: "#999" }}>{edu.startDate} — {edu.endDate}</p>
                </div>
              ))}
            </div>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <div style={{ marginTop: "28px" }}>
              <h2 style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: "#667eea", marginBottom: "10px" }}>Certifications</h2>
              <div style={{ width: "40px", height: "3px", backgroundColor: "#667eea", marginBottom: "12px" }} />
              {certifications.map((cert) => (
                <div key={cert.id} style={{ marginBottom: "10px" }}>
                  <p style={{ fontSize: "11px", fontWeight: "600" }}>{cert.name}</p>
                  <p style={{ fontSize: "10px", color: "#667eea" }}>{cert.issuer} • {cert.date}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column */}
        <div>
          {/* Experience */}
          {experience.length > 0 && (
            <div style={{ marginBottom: "28px" }}>
              <h2 style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: "#667eea", marginBottom: "10px" }}>
                Experience
              </h2>
              <div style={{ width: "40px", height: "3px", backgroundColor: "#667eea", marginBottom: "12px" }} />
              {experience.map((exp) => (
                <div key={exp.id} style={{ marginBottom: "16px", borderLeft: "2px solid #e0e0ff", paddingLeft: "12px" }}>
                  <p style={{ fontSize: "12px", fontWeight: "700" }}>{exp.position}</p>
                  <p style={{ fontSize: "11px", color: "#667eea", fontWeight: "500" }}>{exp.company}</p>
                  <p style={{ fontSize: "10px", color: "#999", marginBottom: "4px" }}>
                    {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                  </p>
                  {exp.description && (
                    <p style={{ fontSize: "10.5px", lineHeight: "1.6", color: "#555", whiteSpace: "pre-line" }}>
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div>
              <h2 style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: "#667eea", marginBottom: "10px" }}>
                Projects
              </h2>
              <div style={{ width: "40px", height: "3px", backgroundColor: "#667eea", marginBottom: "12px" }} />
              {projects.map((proj) => (
                <div key={proj.id} style={{ marginBottom: "12px", borderLeft: "2px solid #e0e0ff", paddingLeft: "12px" }}>
                  <p style={{ fontSize: "12px", fontWeight: "600" }}>{proj.name}</p>
                  <p style={{ fontSize: "10.5px", lineHeight: "1.5", color: "#555" }}>{proj.description}</p>
                  {proj.technologies && <p style={{ fontSize: "10px", color: "#667eea", marginTop: "2px" }}>{proj.technologies}</p>}
                </div>
              ))}
            </div>
          )}

          {/* References */}
          {references.length > 0 && (
            <div style={{ marginTop: "28px" }}>
              <h2 style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: "#667eea", marginBottom: "10px" }}>References</h2>
              <div style={{ width: "40px", height: "3px", backgroundColor: "#667eea", marginBottom: "12px" }} />
              {references.map((ref) => (
                <div key={ref.id} style={{ marginBottom: "10px", borderLeft: "2px solid #e0e0ff", paddingLeft: "12px" }}>
                  <p style={{ fontSize: "11px", fontWeight: "600" }}>{ref.name}</p>
                  <p style={{ fontSize: "10px", color: "#666" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                  {ref.email && <p style={{ fontSize: "10px", color: "#667eea" }}>{ref.email}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};