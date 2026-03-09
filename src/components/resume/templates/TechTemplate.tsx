import { ResumeData } from "@/types/resume";

interface Props {
  data: ResumeData;
}

export const TechTemplate = ({ data }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;

  return (
    <div style={{ fontFamily: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace", color: "#e0e0e0", backgroundColor: "#0d1117", width: "794px", minHeight: "1123px", boxSizing: "border-box" }}>
      {/* Terminal-style header */}
      <div style={{ padding: "30px 40px", borderBottom: "1px solid #21262d" }}>
        <div style={{ display: "flex", gap: "6px", marginBottom: "16px" }}>
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#f85149" }} />
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#d29922" }} />
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#3fb950" }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {personal.photo && (
            <img src={personal.photo} alt="" style={{ width: "64px", height: "64px", borderRadius: "50%", objectFit: "cover", border: "2px solid #3fb950", flexShrink: 0 }} />
          )}
          <div>
            <p style={{ fontSize: "11px", color: "#3fb950" }}>
              <span style={{ color: "#7ee787" }}>~/$</span> whoami
            </p>
            <h1 style={{ fontSize: "26px", fontWeight: "700", color: "#f0f6fc", margin: "4px 0" }}>{personal.name || "Your Name"}</h1>
            {personal.title && <p style={{ fontSize: "12px", color: "#58a6ff" }}>// {personal.title}</p>}
          </div>
        </div>
        <div style={{ display: "flex", gap: "16px", fontSize: "10px", color: "#8b949e", marginTop: "12px", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.website && <span>{personal.website}</span>}
        </div>
      </div>

      <div style={{ padding: "24px 40px" }}>
        {personal.summary && (
          <div style={{ marginBottom: "20px", padding: "12px 16px", backgroundColor: "#161b22", borderLeft: "3px solid #3fb950", borderRadius: "4px" }}>
            <p style={{ fontSize: "10.5px", lineHeight: "1.7", color: "#c9d1d9" }}>{personal.summary}</p>
          </div>
        )}

        {/* Skills as tags */}
        {skills.length > 0 && (
          <div style={{ marginBottom: "20px" }}>
            <p style={{ fontSize: "10px", color: "#3fb950", marginBottom: "8px" }}>## tech_stack</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {skills.map((s) => (
                <span key={s.id} style={{ backgroundColor: "#21262d", color: "#58a6ff", fontSize: "9px", padding: "3px 10px", borderRadius: "12px", border: "1px solid #30363d" }}>{s.name}</span>
              ))}
            </div>
          </div>
        )}

        {experience.length > 0 && (
          <div style={{ marginBottom: "20px" }}>
            <p style={{ fontSize: "10px", color: "#3fb950", marginBottom: "10px" }}>## experience</p>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "14px", paddingLeft: "12px", borderLeft: "2px solid #21262d" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p style={{ fontSize: "12px", fontWeight: "600", color: "#f0f6fc" }}>{exp.position}</p>
                  <span style={{ fontSize: "9px", color: "#8b949e", backgroundColor: "#21262d", padding: "2px 8px", borderRadius: "8px" }}>{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
                </div>
                <p style={{ fontSize: "10.5px", color: "#58a6ff", marginBottom: "4px" }}>{exp.company}</p>
                {exp.description && <p style={{ fontSize: "10px", lineHeight: "1.6", color: "#8b949e", whiteSpace: "pre-line" }}>{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          <div>
            {education.length > 0 && (
              <div>
                <p style={{ fontSize: "10px", color: "#3fb950", marginBottom: "8px" }}>## education</p>
                {education.map((edu) => (
                  <div key={edu.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "11px", fontWeight: "600", color: "#f0f6fc" }}>{edu.school}</p>
                    <p style={{ fontSize: "10px", color: "#c9d1d9" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                    <p style={{ fontSize: "9px", color: "#8b949e" }}>{edu.startDate} — {edu.endDate}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {projects.length > 0 && (
              <div>
                <p style={{ fontSize: "10px", color: "#3fb950", marginBottom: "8px" }}>## projects</p>
                {projects.map((p) => (
                  <div key={p.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "11px", fontWeight: "600", color: "#f0f6fc" }}>📦 {p.name}</p>
                    <p style={{ fontSize: "9.5px", color: "#8b949e", lineHeight: "1.5" }}>{p.description}</p>
                    {p.technologies && <p style={{ fontSize: "9px", color: "#58a6ff" }}>[{p.technologies}]</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {certifications.length > 0 && (
          <div style={{ marginTop: "16px" }}>
            <p style={{ fontSize: "10px", color: "#3fb950", marginBottom: "8px" }}>## certifications</p>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ marginBottom: "8px", paddingLeft: "12px", borderLeft: "2px solid #21262d" }}>
                <p style={{ fontSize: "11px", fontWeight: "600", color: "#f0f6fc" }}>🏅 {cert.name}</p>
                <p style={{ fontSize: "9.5px", color: "#58a6ff" }}>{cert.issuer} • {cert.date}</p>
                {cert.credentialId && <p style={{ fontSize: "9px", color: "#8b949e" }}>ID: {cert.credentialId}</p>}
              </div>
            ))}
          </div>
        )}

        {references.length > 0 && (
          <div style={{ marginTop: "16px" }}>
            <p style={{ fontSize: "10px", color: "#3fb950", marginBottom: "8px" }}>## references</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {references.map((ref) => (
                <div key={ref.id} style={{ padding: "8px 12px", backgroundColor: "#161b22", borderRadius: "4px" }}>
                  <p style={{ fontSize: "10px", fontWeight: "600", color: "#f0f6fc" }}>{ref.name}</p>
                  <p style={{ fontSize: "9px", color: "#8b949e" }}>{ref.title}{ref.company ? ` @ ${ref.company}` : ""}</p>
                  {ref.email && <p style={{ fontSize: "9px", color: "#58a6ff" }}>{ref.email}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
