import { ResumeData } from "@/types/resume";

interface Props {
  data: ResumeData;
}

export const ProfessionalTemplate = ({ data }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;

  return (
    <div style={{ fontFamily: "'Calibri', 'Helvetica Neue', sans-serif", color: "#2d2d2d", backgroundColor: "#fff", width: "794px", minHeight: "1123px", boxSizing: "border-box" }}>
      {/* Header */}
      <div style={{ padding: "40px 50px 24px", borderBottom: "3px solid #2563eb" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          {personal.photo && (
            <img src={personal.photo} alt="" style={{ width: "70px", height: "70px", borderRadius: "50%", objectFit: "cover", border: "2px solid #2563eb", flexShrink: 0 }} />
          )}
          <div>
            <h1 style={{ fontSize: "30px", fontWeight: "700", color: "#1e3a5f", margin: "0 0 4px" }}>{personal.name || "Your Name"}</h1>
            {personal.title && <p style={{ fontSize: "15px", color: "#2563eb", fontWeight: "500" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ display: "flex", gap: "20px", fontSize: "11px", color: "#555", marginTop: "12px", flexWrap: "wrap" }}>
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
            <h2 style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", color: "#1e3a5f", borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "8px" }}>Professional Summary</h2>
            <p style={{ fontSize: "11px", lineHeight: "1.7", color: "#444" }}>{personal.summary}</p>
          </div>
        )}

        {experience.length > 0 && (
          <div style={{ marginBottom: "20px" }}>
            <h2 style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", color: "#1e3a5f", borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px" }}>Experience</h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p style={{ fontSize: "12px", fontWeight: "700", color: "#1e3a5f" }}>{exp.position}</p>
                  <span style={{ fontSize: "10px", color: "#888" }}>{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
                </div>
                <p style={{ fontSize: "11px", color: "#2563eb", fontWeight: "500", marginBottom: "4px" }}>{exp.company}</p>
                {exp.description && <p style={{ fontSize: "10.5px", lineHeight: "1.6", color: "#555", whiteSpace: "pre-line" }}>{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          <div>
            {education.length > 0 && (
              <div style={{ marginBottom: "20px" }}>
                <h2 style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", color: "#1e3a5f", borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px" }}>Education</h2>
                {education.map((edu) => (
                  <div key={edu.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "11px", fontWeight: "600", color: "#1e3a5f" }}>{edu.school}</p>
                    <p style={{ fontSize: "10.5px", color: "#555" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                    <p style={{ fontSize: "10px", color: "#888" }}>{edu.startDate} — {edu.endDate}{edu.gpa ? ` | GPA: ${edu.gpa}` : ""}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {skills.length > 0 && (
              <div style={{ marginBottom: "20px" }}>
                <h2 style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", color: "#1e3a5f", borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px" }}>Skills</h2>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                  {skills.map((s) => (
                    <span key={s.id} style={{ backgroundColor: "#eff6ff", color: "#2563eb", fontSize: "9.5px", padding: "3px 8px", borderRadius: "3px" }}>{s.name}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {projects.length > 0 && (
          <div>
            <h2 style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", color: "#1e3a5f", borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px" }}>Projects</h2>
            {projects.map((p) => (
              <div key={p.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "11px", fontWeight: "600", color: "#1e3a5f" }}>{p.name}</p>
                <p style={{ fontSize: "10.5px", color: "#555", lineHeight: "1.5" }}>{p.description}</p>
              </div>
            ))}
          </div>
        )}

        {certifications.length > 0 && (
          <div style={{ marginTop: "20px" }}>
            <h2 style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", color: "#1e3a5f", borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px" }}>Certifications</h2>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ marginBottom: "8px" }}>
                <p style={{ fontSize: "11px", fontWeight: "600", color: "#1e3a5f" }}>{cert.name}</p>
                <p style={{ fontSize: "10px", color: "#2563eb" }}>{cert.issuer} • {cert.date}</p>
              </div>
            ))}
          </div>
        )}

        {references.length > 0 && (
          <div style={{ marginTop: "20px" }}>
            <h2 style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", color: "#1e3a5f", borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px" }}>References</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {references.map((ref) => (
                <div key={ref.id}>
                  <p style={{ fontSize: "11px", fontWeight: "600", color: "#1e3a5f" }}>{ref.name}</p>
                  <p style={{ fontSize: "10px", color: "#555" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                  {ref.email && <p style={{ fontSize: "10px", color: "#2563eb" }}>{ref.email}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
