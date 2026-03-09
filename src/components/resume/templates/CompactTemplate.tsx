import { ResumeData } from "@/types/resume";

interface Props {
  data: ResumeData;
}

export const CompactTemplate = ({ data }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;

  return (
    <div style={{ fontFamily: "'Arial', 'Helvetica', sans-serif", color: "#333", backgroundColor: "#fff", width: "794px", minHeight: "1123px", boxSizing: "border-box", padding: "30px 36px" }}>
      {/* Header - compact */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px", paddingBottom: "10px", borderBottom: "2px solid #333" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {personal.photo && (
            <img src={personal.photo} alt="" style={{ width: "48px", height: "48px", borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />
          )}
          <div>
            <h1 style={{ fontSize: "22px", fontWeight: "700", margin: "0", color: "#111" }}>{personal.name || "Your Name"}</h1>
            {personal.title && <p style={{ fontSize: "11px", color: "#666" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ textAlign: "right", fontSize: "9.5px", color: "#555", lineHeight: "1.6" }}>
          {personal.email && <div>{personal.email}</div>}
          {personal.phone && <div>{personal.phone}</div>}
          {personal.location && <div>{personal.location}</div>}
          {personal.website && <div>{personal.website}</div>}
        </div>
      </div>

      {personal.summary && (
        <p style={{ fontSize: "10px", lineHeight: "1.5", color: "#555", marginBottom: "10px" }}>{personal.summary}</p>
      )}

      {/* Three column layout */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "16px" }}>
        {/* Experience */}
        <div>
          {experience.length > 0 && (
            <div>
              <h2 style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "#111", borderBottom: "1px solid #ddd", paddingBottom: "3px", marginBottom: "8px" }}>Experience</h2>
              {experience.map((exp) => (
                <div key={exp.id} style={{ marginBottom: "10px" }}>
                  <p style={{ fontSize: "10px", fontWeight: "700", color: "#111" }}>{exp.position}</p>
                  <p style={{ fontSize: "9px", color: "#666" }}>{exp.company} | {exp.startDate} — {exp.current ? "Present" : exp.endDate}</p>
                  {exp.description && <p style={{ fontSize: "9px", lineHeight: "1.5", color: "#555", whiteSpace: "pre-line", marginTop: "2px" }}>{exp.description}</p>}
                </div>
              ))}
            </div>
          )}
          {projects.length > 0 && (
            <div style={{ marginTop: "10px" }}>
              <h2 style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "#111", borderBottom: "1px solid #ddd", paddingBottom: "3px", marginBottom: "8px" }}>Projects</h2>
              {projects.map((p) => (
                <div key={p.id} style={{ marginBottom: "8px" }}>
                  <p style={{ fontSize: "9.5px", fontWeight: "600", color: "#111" }}>{p.name}</p>
                  <p style={{ fontSize: "9px", color: "#555", lineHeight: "1.4" }}>{p.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Education */}
        <div>
          {education.length > 0 && (
            <div>
              <h2 style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "#111", borderBottom: "1px solid #ddd", paddingBottom: "3px", marginBottom: "8px" }}>Education</h2>
              {education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: "8px" }}>
                  <p style={{ fontSize: "9.5px", fontWeight: "600", color: "#111" }}>{edu.school}</p>
                  <p style={{ fontSize: "9px", color: "#555" }}>{edu.degree}</p>
                  <p style={{ fontSize: "8.5px", color: "#888" }}>{edu.startDate}–{edu.endDate}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Skills */}
        <div>
          {skills.length > 0 && (
            <div>
              <h2 style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "#111", borderBottom: "1px solid #ddd", paddingBottom: "3px", marginBottom: "8px" }}>Skills</h2>
              {skills.map((s) => (
                <p key={s.id} style={{ fontSize: "9px", color: "#333", marginBottom: "3px" }}>• {s.name}</p>
              ))}
            </div>
          )}
          {certifications.length > 0 && (
            <div style={{ marginTop: "10px" }}>
              <h2 style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "#111", borderBottom: "1px solid #ddd", paddingBottom: "3px", marginBottom: "8px" }}>Certifications</h2>
              {certifications.map((cert) => (
                <div key={cert.id} style={{ marginBottom: "6px" }}>
                  <p style={{ fontSize: "9px", fontWeight: "600", color: "#111" }}>{cert.name}</p>
                  <p style={{ fontSize: "8.5px", color: "#666" }}>{cert.issuer} • {cert.date}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {references.length > 0 && (
        <div style={{ marginTop: "10px" }}>
          <h2 style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "#111", borderBottom: "1px solid #ddd", paddingBottom: "3px", marginBottom: "8px" }}>References</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px" }}>
            {references.map((ref) => (
              <div key={ref.id}>
                <p style={{ fontSize: "9px", fontWeight: "600" }}>{ref.name}</p>
                <p style={{ fontSize: "8.5px", color: "#555" }}>{ref.title}</p>
                {ref.email && <p style={{ fontSize: "8.5px", color: "#888" }}>{ref.email}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
