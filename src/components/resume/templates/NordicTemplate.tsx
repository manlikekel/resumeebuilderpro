import { ResumeData } from "@/types/resume";

interface Props {
  data: ResumeData;
}

export const NordicTemplate = ({ data }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;

  return (
    <div style={{ fontFamily: "'Helvetica Neue', 'Arial', sans-serif", color: "#2c3e50", backgroundColor: "#f9fafb", width: "794px", minHeight: "1123px", boxSizing: "border-box", padding: "50px 56px" }}>
      {/* Header - clean nordic style */}
      <div style={{ marginBottom: "30px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "12px" }}>
          {personal.photo && (
            <img src={personal.photo} alt="" style={{ width: "60px", height: "60px", borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />
          )}
          <div>
            <h1 style={{ fontSize: "28px", fontWeight: "300", color: "#2c3e50", margin: "0", letterSpacing: "1px" }}>{personal.name || "Your Name"}</h1>
            {personal.title && <p style={{ fontSize: "12px", color: "#7f8c8d", fontWeight: "300", letterSpacing: "1.5px", textTransform: "uppercase" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ width: "40px", height: "2px", backgroundColor: "#3498db", marginBottom: "10px" }} />
        <div style={{ display: "flex", gap: "16px", fontSize: "10px", color: "#95a5a6", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.website && <span>{personal.website}</span>}
        </div>
      </div>

      {personal.summary && (
        <div style={{ marginBottom: "28px" }}>
          <p style={{ fontSize: "11px", lineHeight: "1.8", color: "#7f8c8d", fontWeight: "300" }}>{personal.summary}</p>
        </div>
      )}

      {experience.length > 0 && (
        <div style={{ marginBottom: "28px" }}>
          <h2 style={{ fontSize: "10px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: "#3498db", marginBottom: "14px" }}>Experience</h2>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: "18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <p style={{ fontSize: "12.5px", fontWeight: "500", color: "#2c3e50" }}>{exp.position}</p>
                <span style={{ fontSize: "9.5px", color: "#bdc3c7" }}>{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
              </div>
              <p style={{ fontSize: "10.5px", color: "#3498db", fontWeight: "400", marginBottom: "6px" }}>{exp.company}</p>
              {exp.description && <p style={{ fontSize: "10px", lineHeight: "1.7", color: "#7f8c8d", fontWeight: "300", whiteSpace: "pre-line" }}>{exp.description}</p>}
            </div>
          ))}
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>
        <div>
          {education.length > 0 && (
            <div style={{ marginBottom: "24px" }}>
              <h2 style={{ fontSize: "10px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: "#3498db", marginBottom: "12px" }}>Education</h2>
              {education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: "12px" }}>
                  <p style={{ fontSize: "11px", fontWeight: "500", color: "#2c3e50" }}>{edu.school}</p>
                  <p style={{ fontSize: "10px", color: "#7f8c8d", fontWeight: "300" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                  <p style={{ fontSize: "9.5px", color: "#bdc3c7" }}>{edu.startDate} — {edu.endDate}</p>
                </div>
              ))}
            </div>
          )}
          {projects.length > 0 && (
            <div>
              <h2 style={{ fontSize: "10px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: "#3498db", marginBottom: "12px" }}>Projects</h2>
              {projects.map((p) => (
                <div key={p.id} style={{ marginBottom: "10px" }}>
                  <p style={{ fontSize: "10.5px", fontWeight: "500", color: "#2c3e50" }}>{p.name}</p>
                  <p style={{ fontSize: "9.5px", color: "#7f8c8d", fontWeight: "300", lineHeight: "1.5" }}>{p.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          {skills.length > 0 && (
            <div>
              <h2 style={{ fontSize: "10px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: "#3498db", marginBottom: "12px" }}>Skills</h2>
              {skills.map((s) => (
                <div key={s.id} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                  <span style={{ fontSize: "10px", color: "#2c3e50", fontWeight: "300", minWidth: "100px" }}>{s.name}</span>
                  <div style={{ flex: 1, display: "flex", gap: "3px" }}>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} style={{ width: "16px", height: "3px", borderRadius: "1px", backgroundColor: i <= s.level ? "#3498db" : "#ecf0f1" }} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {certifications.length > 0 && (
          <div style={{ marginTop: "24px" }}>
            <h2 style={{ fontSize: "10px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: "#3498db", marginBottom: "12px" }}>Certifications</h2>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "10.5px", fontWeight: "500", color: "#2c3e50" }}>{cert.name}</p>
                <p style={{ fontSize: "9.5px", color: "#3498db", fontWeight: "300" }}>{cert.issuer} • {cert.date}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {references.length > 0 && (
        <div style={{ marginTop: "28px" }}>
          <h2 style={{ fontSize: "10px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: "#3498db", marginBottom: "12px" }}>References</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            {references.map((ref) => (
              <div key={ref.id}>
                <p style={{ fontSize: "10.5px", fontWeight: "500", color: "#2c3e50" }}>{ref.name}</p>
                <p style={{ fontSize: "9.5px", color: "#7f8c8d", fontWeight: "300" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                {ref.email && <p style={{ fontSize: "9.5px", color: "#3498db", fontWeight: "300" }}>{ref.email}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
