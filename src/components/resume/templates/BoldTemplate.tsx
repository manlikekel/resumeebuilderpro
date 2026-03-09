import { ResumeData } from "@/types/resume";

interface Props {
  data: ResumeData;
}

export const BoldTemplate = ({ data }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;

  return (
    <div style={{ fontFamily: "'Impact', 'Arial Black', sans-serif", color: "#111", backgroundColor: "#fff", width: "794px", minHeight: "1123px", boxSizing: "border-box" }}>
      {/* Header */}
      <div style={{ backgroundColor: "#111", padding: "40px 50px", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          {personal.photo && (
            <img src={personal.photo} alt="" style={{ width: "72px", height: "72px", borderRadius: "50%", objectFit: "cover", border: "3px solid #ff3e3e", flexShrink: 0 }} />
          )}
          <div>
            <h1 style={{ fontSize: "38px", fontWeight: "900", textTransform: "uppercase", letterSpacing: "2px", margin: "0", lineHeight: "1.1" }}>{personal.name || "YOUR NAME"}</h1>
            {personal.title && <p style={{ fontSize: "14px", color: "#ff3e3e", fontWeight: "400", fontFamily: "'Helvetica Neue', sans-serif", textTransform: "uppercase", letterSpacing: "3px", marginTop: "4px" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ display: "flex", gap: "20px", fontSize: "10px", color: "#aaa", marginTop: "14px", fontFamily: "'Helvetica Neue', sans-serif", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.website && <span>{personal.website}</span>}
        </div>
      </div>

      <div style={{ padding: "28px 50px", fontFamily: "'Helvetica Neue', 'Arial', sans-serif" }}>
        {personal.summary && (
          <div style={{ marginBottom: "24px", borderLeft: "4px solid #ff3e3e", paddingLeft: "16px" }}>
            <p style={{ fontSize: "11.5px", lineHeight: "1.7", color: "#444" }}>{personal.summary}</p>
          </div>
        )}

        {experience.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontSize: "16px", fontWeight: "900", textTransform: "uppercase", color: "#111", fontFamily: "'Impact', sans-serif", marginBottom: "12px" }}>Experience</h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <p style={{ fontSize: "13px", fontWeight: "700", color: "#111" }}>{exp.position}</p>
                  <span style={{ fontSize: "10px", color: "#ff3e3e", fontWeight: "600" }}>{exp.startDate} — {exp.current ? "NOW" : exp.endDate}</span>
                </div>
                <p style={{ fontSize: "11px", color: "#666", fontWeight: "500", marginBottom: "4px" }}>{exp.company}</p>
                {exp.description && <p style={{ fontSize: "10.5px", lineHeight: "1.6", color: "#555", whiteSpace: "pre-line" }}>{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {skills.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontSize: "16px", fontWeight: "900", textTransform: "uppercase", color: "#111", fontFamily: "'Impact', sans-serif", marginBottom: "10px" }}>Skills</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {skills.map((s) => (
                <span key={s.id} style={{ backgroundColor: "#111", color: "#fff", fontSize: "9.5px", padding: "4px 10px", fontWeight: "600", textTransform: "uppercase" }}>{s.name}</span>
              ))}
            </div>
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          <div>
            {education.length > 0 && (
              <div>
                <h2 style={{ fontSize: "16px", fontWeight: "900", textTransform: "uppercase", color: "#111", fontFamily: "'Impact', sans-serif", marginBottom: "10px" }}>Education</h2>
                {education.map((edu) => (
                  <div key={edu.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "11px", fontWeight: "700", color: "#111" }}>{edu.school}</p>
                    <p style={{ fontSize: "10.5px", color: "#555" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                    <p style={{ fontSize: "10px", color: "#999" }}>{edu.startDate} — {edu.endDate}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {projects.length > 0 && (
              <div>
                <h2 style={{ fontSize: "16px", fontWeight: "900", textTransform: "uppercase", color: "#111", fontFamily: "'Impact', sans-serif", marginBottom: "10px" }}>Projects</h2>
                {projects.map((p) => (
                  <div key={p.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "11px", fontWeight: "700", color: "#111" }}>{p.name}</p>
                    <p style={{ fontSize: "10px", color: "#555", lineHeight: "1.5" }}>{p.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {certifications.length > 0 && (
          <div style={{ marginTop: "24px" }}>
            <h2 style={{ fontSize: "16px", fontWeight: "900", textTransform: "uppercase", color: "#111", fontFamily: "'Impact', sans-serif", marginBottom: "10px" }}>Certifications</h2>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ marginBottom: "8px" }}>
                <p style={{ fontSize: "11px", fontWeight: "700", color: "#111" }}>{cert.name}</p>
                <p style={{ fontSize: "10px", color: "#ff3e3e", fontWeight: "600" }}>{cert.issuer} • {cert.date}</p>
              </div>
            ))}
          </div>
        )}

        {references.length > 0 && (
          <div style={{ marginTop: "24px" }}>
            <h2 style={{ fontSize: "16px", fontWeight: "900", textTransform: "uppercase", color: "#111", fontFamily: "'Impact', sans-serif", marginBottom: "10px" }}>References</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {references.map((ref) => (
                <div key={ref.id}>
                  <p style={{ fontSize: "11px", fontWeight: "700", color: "#111" }}>{ref.name}</p>
                  <p style={{ fontSize: "10px", color: "#666" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                  {ref.email && <p style={{ fontSize: "10px", color: "#ff3e3e" }}>{ref.email}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
