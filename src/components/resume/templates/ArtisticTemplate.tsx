import { ResumeData } from "@/types/resume";

interface Props {
  data: ResumeData;
}

export const ArtisticTemplate = ({ data }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;

  return (
    <div style={{ fontFamily: "'Trebuchet MS', 'Gill Sans', sans-serif", color: "#333", backgroundColor: "#fff", width: "794px", minHeight: "1123px", boxSizing: "border-box", display: "flex" }}>
      {/* Left color sidebar */}
      <div style={{ width: "240px", backgroundColor: "#6c3483", color: "#fff", padding: "36px 24px", flexShrink: 0 }}>
        {personal.photo && (
          <img src={personal.photo} alt="" style={{ width: "100px", height: "100px", borderRadius: "50%", objectFit: "cover", margin: "0 auto 16px", display: "block", border: "3px solid rgba(255,255,255,0.3)" }} />
        )}
        <h1 style={{ fontSize: "20px", fontWeight: "700", textAlign: "center", margin: "0 0 4px" }}>{personal.name || "Your Name"}</h1>
        {personal.title && <p style={{ fontSize: "10px", textAlign: "center", color: "#d2b4de", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "20px" }}>{personal.title}</p>}

        <div style={{ fontSize: "9.5px", lineHeight: "1.8", color: "#e8daef", marginBottom: "20px" }}>
          {personal.email && <p>✉ {personal.email}</p>}
          {personal.phone && <p>☎ {personal.phone}</p>}
          {personal.location && <p>📍 {personal.location}</p>}
          {personal.website && <p>🌐 {personal.website}</p>}
        </div>

        {skills.length > 0 && (
          <div style={{ marginBottom: "20px" }}>
            <h2 style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "10px", color: "#f5b7b1" }}>Skills</h2>
            {skills.map((s) => (
              <div key={s.id} style={{ marginBottom: "6px" }}>
                <p style={{ fontSize: "9px", marginBottom: "2px" }}>{s.name}</p>
                <div style={{ height: "3px", backgroundColor: "rgba(255,255,255,0.2)", borderRadius: "2px" }}>
                  <div style={{ height: "3px", backgroundColor: "#f5b7b1", borderRadius: "2px", width: `${s.level * 20}%` }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {education.length > 0 && (
          <div>
            <h2 style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "10px", color: "#f5b7b1" }}>Education</h2>
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "10px", fontWeight: "600" }}>{edu.school}</p>
                <p style={{ fontSize: "9px", color: "#d2b4de" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                <p style={{ fontSize: "8.5px", color: "#bb8fce" }}>{edu.startDate} — {edu.endDate}</p>
              </div>
            ))}
          </div>
        )}
        {certifications.length > 0 && (
          <div style={{ marginTop: "20px" }}>
            <h2 style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "10px", color: "#f5b7b1" }}>Certifications</h2>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ marginBottom: "8px" }}>
                <p style={{ fontSize: "9.5px", fontWeight: "600" }}>{cert.name}</p>
                <p style={{ fontSize: "8.5px", color: "#d2b4de" }}>{cert.issuer}</p>
                <p style={{ fontSize: "8px", color: "#bb8fce" }}>{cert.date}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: "36px 32px" }}>
        {personal.summary && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "2px", color: "#6c3483", marginBottom: "8px" }}>About Me</h2>
            <p style={{ fontSize: "10.5px", lineHeight: "1.7", color: "#555" }}>{personal.summary}</p>
          </div>
        )}

        {experience.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "2px", color: "#6c3483", marginBottom: "12px" }}>Experience</h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "16px", paddingLeft: "14px", borderLeft: "3px solid #d2b4de" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p style={{ fontSize: "12px", fontWeight: "600", color: "#333" }}>{exp.position}</p>
                  <span style={{ fontSize: "9px", color: "#999" }}>{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
                </div>
                <p style={{ fontSize: "10.5px", color: "#6c3483", marginBottom: "4px" }}>{exp.company}</p>
                {exp.description && <p style={{ fontSize: "10px", lineHeight: "1.6", color: "#555", whiteSpace: "pre-line" }}>{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {projects.length > 0 && (
          <div>
            <h2 style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "2px", color: "#6c3483", marginBottom: "12px" }}>Projects</h2>
            {projects.map((p) => (
              <div key={p.id} style={{ marginBottom: "12px", padding: "10px", backgroundColor: "#f8f0fc", borderRadius: "6px" }}>
                <p style={{ fontSize: "11px", fontWeight: "600", color: "#6c3483" }}>{p.name}</p>
                <p style={{ fontSize: "9.5px", color: "#555", lineHeight: "1.5" }}>{p.description}</p>
                {p.technologies && <p style={{ fontSize: "9px", color: "#6c3483", marginTop: "2px" }}>{p.technologies}</p>}
              </div>
            ))}
            </div>
          )}

          {/* References */}
          {references.length > 0 && (
            <div style={{ marginTop: "24px" }}>
              <h2 style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "2px", color: "#6c3483", marginBottom: "12px" }}>References</h2>
              {references.map((ref) => (
                <div key={ref.id} style={{ marginBottom: "12px", padding: "10px", backgroundColor: "#f8f0fc", borderRadius: "6px" }}>
                  <p style={{ fontSize: "10.5px", fontWeight: "600", color: "#6c3483" }}>{ref.name}</p>
                  <p style={{ fontSize: "9.5px", color: "#555" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                  {ref.email && <p style={{ fontSize: "9px", color: "#6c3483" }}>{ref.email}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };
