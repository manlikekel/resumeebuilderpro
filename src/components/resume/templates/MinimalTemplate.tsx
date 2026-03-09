import { ResumeData } from "@/types/resume";

interface Props {
  data: ResumeData;
}

export const MinimalTemplate = ({ data }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;
  
  return (
    <div
      style={{
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
        color: "#1a1a1a",
        backgroundColor: "#ffffff",
        padding: "60px 64px",
        width: "794px",
        minHeight: "1123px",
        boxSizing: "border-box",
      }}
    >
      {/* Name - very large, light weight */}
      <div style={{ marginBottom: "32px", display: "flex", alignItems: "center", gap: "20px" }}>
        {personal.photo && (
          <img src={personal.photo} alt="" style={{ width: "72px", height: "72px", borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />
        )}
        <div>
        <h1 style={{ fontSize: "42px", fontWeight: "200", letterSpacing: "-1px", margin: "0 0 4px 0", color: "#000" }}>
          {personal.name || "Your Name"}
        </h1>
        {personal.title && (
          <p style={{ fontSize: "14px", fontWeight: "400", color: "#888", marginBottom: "12px" }}>{personal.title}</p>
        )}
        <div style={{ height: "1px", backgroundColor: "#e0e0e0", marginBottom: "12px" }} />
        <div style={{ display: "flex", gap: "20px", fontSize: "11px", color: "#888", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.website && <span>{personal.website}</span>}
        </div>
        </div>
      </div>

      {/* Summary */}
      {personal.summary && (
        <div style={{ marginBottom: "28px" }}>
          <p style={{ fontSize: "12px", lineHeight: "1.8", color: "#555" }}>{personal.summary}</p>
        </div>
      )}

      <div style={{ height: "1px", backgroundColor: "#f0f0f0", marginBottom: "28px" }} />

      {/* Experience */}
      {experience.length > 0 && (
        <div style={{ marginBottom: "28px" }}>
          <h2 style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "3px", color: "#aaa", marginBottom: "16px", fontWeight: "500" }}>
            Experience
          </h2>
          {experience.map((exp, i) => (
            <div key={exp.id} style={{ marginBottom: i < experience.length - 1 ? "20px" : "0", display: "grid", gridTemplateColumns: "130px 1fr", gap: "20px" }}>
              <div>
                <p style={{ fontSize: "10px", color: "#aaa" }}>{exp.startDate} —<br/>{exp.current ? "Present" : exp.endDate}</p>
                <p style={{ fontSize: "10.5px", color: "#888", marginTop: "4px" }}>{exp.company}</p>
              </div>
              <div>
                <p style={{ fontSize: "13px", fontWeight: "500" }}>{exp.position}</p>
                {exp.description && (
                  <p style={{ fontSize: "10.5px", lineHeight: "1.6", color: "#666", marginTop: "4px", whiteSpace: "pre-line" }}>
                    {exp.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ height: "1px", backgroundColor: "#f0f0f0", marginBottom: "28px" }} />

      {/* Education */}
      {education.length > 0 && (
        <div style={{ marginBottom: "28px" }}>
          <h2 style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "3px", color: "#aaa", marginBottom: "16px", fontWeight: "500" }}>
            Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} style={{ display: "grid", gridTemplateColumns: "130px 1fr", gap: "20px", marginBottom: "12px" }}>
              <p style={{ fontSize: "10px", color: "#aaa" }}>{edu.startDate} — {edu.endDate}</p>
              <div>
                <p style={{ fontSize: "13px", fontWeight: "500" }}>{edu.school}</p>
                <p style={{ fontSize: "11px", color: "#666" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div style={{ marginBottom: "28px" }}>
          <div style={{ height: "1px", backgroundColor: "#f0f0f0", marginBottom: "28px" }} />
          <h2 style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "3px", color: "#aaa", marginBottom: "16px", fontWeight: "500" }}>
            Skills
          </h2>
          <p style={{ fontSize: "11px", color: "#666", lineHeight: "1.8" }}>
            {skills.map(s => s.name).join("  ·  ")}
          </p>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div>
          <div style={{ height: "1px", backgroundColor: "#f0f0f0", marginBottom: "28px" }} />
          <h2 style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "3px", color: "#aaa", marginBottom: "16px", fontWeight: "500" }}>
            Projects
          </h2>
          {projects.map((proj) => (
            <div key={proj.id} style={{ marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                <p style={{ fontSize: "12px", fontWeight: "500" }}>{proj.name}</p>
                {proj.url && <span style={{ fontSize: "10px", color: "#aaa" }}>{proj.url}</span>}
              </div>
              <p style={{ fontSize: "10.5px", lineHeight: "1.6", color: "#666" }}>{proj.description}</p>
              {proj.technologies && <p style={{ fontSize: "10px", color: "#aaa", marginTop: "2px" }}>{proj.technologies}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div>
          <div style={{ height: "1px", backgroundColor: "#f0f0f0", marginBottom: "28px" }} />
          <h2 style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "3px", color: "#aaa", marginBottom: "16px", fontWeight: "500" }}>Certifications</h2>
          {certifications.map((cert) => (
            <div key={cert.id} style={{ display: "grid", gridTemplateColumns: "130px 1fr", gap: "20px", marginBottom: "12px" }}>
              <p style={{ fontSize: "10px", color: "#aaa" }}>{cert.date}</p>
              <div>
                <p style={{ fontSize: "12px", fontWeight: "500" }}>{cert.name}</p>
                <p style={{ fontSize: "11px", color: "#666" }}>{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* References */}
      {references.length > 0 && (
        <div>
          <div style={{ height: "1px", backgroundColor: "#f0f0f0", marginBottom: "28px" }} />
          <h2 style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "3px", color: "#aaa", marginBottom: "16px", fontWeight: "500" }}>References</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            {references.map((ref) => (
              <div key={ref.id}>
                <p style={{ fontSize: "12px", fontWeight: "500" }}>{ref.name}</p>
                <p style={{ fontSize: "10.5px", color: "#666" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                {ref.email && <p style={{ fontSize: "10px", color: "#aaa" }}>{ref.email}</p>}
                {ref.phone && <p style={{ fontSize: "10px", color: "#aaa" }}>{ref.phone}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};