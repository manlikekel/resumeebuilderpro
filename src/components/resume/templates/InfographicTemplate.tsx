import { ResumeData } from "@/types/resume";

interface Props {
  data: ResumeData;
}

export const InfographicTemplate = ({ data }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;

  return (
    <div style={{ fontFamily: "'Poppins', 'Segoe UI', sans-serif", color: "#333", backgroundColor: "#fff", width: "794px", minHeight: "1123px", boxSizing: "border-box", display: "flex" }}>
      {/* Left panel */}
      <div style={{ width: "260px", background: "linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", color: "#fff", padding: "36px 24px", flexShrink: 0 }}>
        {personal.photo && (
          <img src={personal.photo} alt="" style={{ width: "100px", height: "100px", borderRadius: "50%", objectFit: "cover", margin: "0 auto 14px", display: "block", border: "3px solid #e94560" }} />
        )}
        <h1 style={{ fontSize: "18px", fontWeight: "700", textAlign: "center", margin: "0 0 2px" }}>{personal.name || "Your Name"}</h1>
        {personal.title && <p style={{ fontSize: "9.5px", textAlign: "center", color: "#e94560", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "20px" }}>{personal.title}</p>}

        <div style={{ fontSize: "9px", lineHeight: "2", color: "#a0aec0", marginBottom: "20px" }}>
          {personal.email && <p>📧 {personal.email}</p>}
          {personal.phone && <p>📱 {personal.phone}</p>}
          {personal.location && <p>📍 {personal.location}</p>}
          {personal.website && <p>🌐 {personal.website}</p>}
        </div>

        {/* Skills with circular indicators */}
        {skills.length > 0 && (
          <div style={{ marginBottom: "20px" }}>
            <h2 style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "2px", color: "#e94560", marginBottom: "10px" }}>Skills</h2>
            {skills.map((s) => (
              <div key={s.id} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                <div style={{ width: "28px", height: "28px", borderRadius: "50%", border: "2px solid #e94560", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "8px", fontWeight: "700", color: "#e94560", flexShrink: 0 }}>
                  {s.level * 20}%
                </div>
                <span style={{ fontSize: "9px", color: "#cbd5e0" }}>{s.name}</span>
              </div>
            ))}
          </div>
        )}

        {education.length > 0 && (
          <div>
            <h2 style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "2px", color: "#e94560", marginBottom: "10px" }}>Education</h2>
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "9.5px", fontWeight: "600" }}>{edu.degree}</p>
                <p style={{ fontSize: "8.5px", color: "#a0aec0" }}>{edu.school}</p>
                <p style={{ fontSize: "8px", color: "#718096" }}>{edu.startDate} — {edu.endDate}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right content */}
      <div style={{ flex: 1, padding: "36px 30px" }}>
        {personal.summary && (
          <div style={{ marginBottom: "24px", padding: "14px 16px", backgroundColor: "#f7fafc", borderRadius: "8px", borderLeft: "4px solid #e94560" }}>
            <p style={{ fontSize: "10.5px", lineHeight: "1.7", color: "#555" }}>{personal.summary}</p>
          </div>
        )}

        {experience.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: "#1a1a2e", marginBottom: "14px" }}>Experience</h2>
            {experience.map((exp, i) => (
              <div key={exp.id} style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                  <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#e94560" }} />
                  {i < experience.length - 1 && <div style={{ width: "2px", flex: 1, backgroundColor: "#e2e8f0" }} />}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <p style={{ fontSize: "11.5px", fontWeight: "600", color: "#1a1a2e" }}>{exp.position}</p>
                    <span style={{ fontSize: "9px", color: "#e94560", fontWeight: "600" }}>{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
                  </div>
                  <p style={{ fontSize: "10px", color: "#0f3460", marginBottom: "4px" }}>{exp.company}</p>
                  {exp.description && <p style={{ fontSize: "9.5px", lineHeight: "1.6", color: "#666", whiteSpace: "pre-line" }}>{exp.description}</p>}
                </div>
              </div>
            ))}
          </div>
        )}

        {projects.length > 0 && (
          <div>
            <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: "#1a1a2e", marginBottom: "12px" }}>Projects</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              {projects.map((p) => (
                <div key={p.id} style={{ padding: "10px", border: "1px solid #e2e8f0", borderRadius: "6px" }}>
                  <p style={{ fontSize: "10.5px", fontWeight: "600", color: "#1a1a2e" }}>{p.name}</p>
                  <p style={{ fontSize: "9px", color: "#666", lineHeight: "1.5", marginTop: "2px" }}>{p.description}</p>
                  {p.technologies && <p style={{ fontSize: "8.5px", color: "#e94560", marginTop: "4px" }}>{p.technologies}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {certifications.length > 0 && (
          <div style={{ marginTop: "24px" }}>
            <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: "#1a1a2e", marginBottom: "12px" }}>Certifications</h2>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ display: "flex", gap: "10px", marginBottom: "10px", alignItems: "center" }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "2px", backgroundColor: "#e94560", flexShrink: 0 }} />
                <div>
                  <p style={{ fontSize: "10.5px", fontWeight: "600", color: "#1a1a2e" }}>{cert.name}</p>
                  <p style={{ fontSize: "9px", color: "#e94560" }}>{cert.issuer} • {cert.date}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {references.length > 0 && (
          <div style={{ marginTop: "24px" }}>
            <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: "#1a1a2e", marginBottom: "12px" }}>References</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              {references.map((ref) => (
                <div key={ref.id} style={{ padding: "8px", border: "1px solid #e2e8f0", borderRadius: "6px" }}>
                  <p style={{ fontSize: "10px", fontWeight: "600", color: "#1a1a2e" }}>{ref.name}</p>
                  <p style={{ fontSize: "9px", color: "#666" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                  {ref.email && <p style={{ fontSize: "8.5px", color: "#e94560" }}>{ref.email}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
