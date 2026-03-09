import { ResumeData } from "@/types/resume";

interface Props {
  data: ResumeData;
}

export const RetroTemplate = ({ data }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;

  return (
    <div style={{ fontFamily: "'Courier New', 'Courier', monospace", color: "#3e2723", backgroundColor: "#fdf6ec", width: "794px", minHeight: "1123px", boxSizing: "border-box", padding: "44px 50px" }}>
      {/* Header with retro border */}
      <div style={{ border: "3px double #8d6e63", padding: "20px 24px", marginBottom: "20px", textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "16px", marginBottom: "8px" }}>
          {personal.photo && (
            <img src={personal.photo} alt="" style={{ width: "64px", height: "64px", borderRadius: "50%", objectFit: "cover", border: "2px solid #8d6e63", flexShrink: 0 }} />
          )}
          <div>
            <h1 style={{ fontSize: "28px", fontWeight: "700", margin: "0", letterSpacing: "2px", textTransform: "uppercase" }}>{personal.name || "YOUR NAME"}</h1>
            {personal.title && <p style={{ fontSize: "12px", color: "#8d6e63", letterSpacing: "3px", textTransform: "uppercase" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ fontSize: "9.5px", color: "#795548", display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>| {personal.phone}</span>}
          {personal.location && <span>| {personal.location}</span>}
          {personal.website && <span>| {personal.website}</span>}
        </div>
      </div>

      {personal.summary && (
        <div style={{ marginBottom: "18px" }}>
          <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: "1px dashed #8d6e63", paddingBottom: "4px", marginBottom: "8px" }}>~ About ~</h2>
          <p style={{ fontSize: "10.5px", lineHeight: "1.7", color: "#5d4037" }}>{personal.summary}</p>
        </div>
      )}

      {experience.length > 0 && (
        <div style={{ marginBottom: "18px" }}>
          <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: "1px dashed #8d6e63", paddingBottom: "4px", marginBottom: "10px" }}>~ Experience ~</h2>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <p style={{ fontSize: "11.5px", fontWeight: "700" }}>{exp.position}</p>
                <span style={{ fontSize: "9.5px", color: "#8d6e63" }}>{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
              </div>
              <p style={{ fontSize: "10.5px", color: "#8d6e63", marginBottom: "4px" }}>{exp.company}</p>
              {exp.description && <p style={{ fontSize: "10px", lineHeight: "1.6", color: "#5d4037", whiteSpace: "pre-line" }}>{exp.description}</p>}
            </div>
          ))}
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        <div>
          {education.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: "1px dashed #8d6e63", paddingBottom: "4px", marginBottom: "8px" }}>~ Education ~</h2>
              {education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: "8px" }}>
                  <p style={{ fontSize: "10.5px", fontWeight: "700" }}>{edu.school}</p>
                  <p style={{ fontSize: "10px", color: "#5d4037" }}>{edu.degree}{edu.field ? `, ${edu.field}` : ""}</p>
                  <p style={{ fontSize: "9.5px", color: "#8d6e63" }}>{edu.startDate} — {edu.endDate}</p>
                </div>
              ))}
            </div>
          )}
          {projects.length > 0 && (
            <div>
              <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: "1px dashed #8d6e63", paddingBottom: "4px", marginBottom: "8px" }}>~ Projects ~</h2>
              {projects.map((p) => (
                <div key={p.id} style={{ marginBottom: "8px" }}>
                  <p style={{ fontSize: "10.5px", fontWeight: "700" }}>» {p.name}</p>
                  <p style={{ fontSize: "9.5px", color: "#5d4037", lineHeight: "1.5" }}>{p.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          {skills.length > 0 && (
            <div>
              <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: "1px dashed #8d6e63", paddingBottom: "4px", marginBottom: "8px" }}>~ Skills ~</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {skills.map((s) => (
                  <span key={s.id} style={{ border: "1px solid #8d6e63", fontSize: "9px", padding: "3px 8px", color: "#3e2723" }}>[ {s.name} ]</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {certifications.length > 0 && (
        <div style={{ marginTop: "18px" }}>
          <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: "1px dashed #8d6e63", paddingBottom: "4px", marginBottom: "10px" }}>~ Certifications ~</h2>
          {certifications.map((cert) => (
            <div key={cert.id} style={{ marginBottom: "8px" }}>
              <p style={{ fontSize: "10.5px", fontWeight: "700" }}>» {cert.name}</p>
              <p style={{ fontSize: "9.5px", color: "#8d6e63" }}>{cert.issuer} • {cert.date}</p>
            </div>
          ))}
        </div>
      )}

      {references.length > 0 && (
        <div style={{ marginTop: "18px" }}>
          <h2 style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: "1px dashed #8d6e63", paddingBottom: "4px", marginBottom: "10px" }}>~ References ~</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            {references.map((ref) => (
              <div key={ref.id} style={{ border: "1px solid #8d6e63", padding: "8px" }}>
                <p style={{ fontSize: "10px", fontWeight: "700" }}>{ref.name}</p>
                <p style={{ fontSize: "9px", color: "#5d4037" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                {ref.email && <p style={{ fontSize: "9px", color: "#8d6e63" }}>{ref.email}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
