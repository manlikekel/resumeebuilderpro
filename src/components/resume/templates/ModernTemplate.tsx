import { ResumeData } from "@/types/resume";

interface Props {
  data: ResumeData;
}

export const ModernTemplate = ({ data }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;
  
  return (
    <div
      style={{
        fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
        color: "#1a1a1a",
        backgroundColor: "#ffffff",
        width: "794px",
        minHeight: "1123px",
        display: "flex",
        boxSizing: "border-box",
      }}
    >
      {/* Left Sidebar */}
      <div
        style={{
          width: "280px",
          minWidth: "280px",
          backgroundColor: "#1a2744",
          color: "#e8eaf6",
          padding: "40px 28px",
        }}
      >
        {/* Name */}
        <div style={{ marginBottom: "32px" }}>
          {personal.photo && (
            <img src={personal.photo} alt="" style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover", marginBottom: "14px", border: "3px solid #5b9bd5" }} />
          )}
          <h1 style={{ fontSize: "22px", fontWeight: "700", color: "#ffffff", lineHeight: "1.2", marginBottom: "6px" }}>
            {personal.name || "Your Name"}
          </h1>
          {personal.title && (
            <p style={{ fontSize: "12px", color: "#93b4e8", fontWeight: "400", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              {personal.title}
            </p>
          )}
        </div>

        {/* Contact */}
        <div style={{ marginBottom: "28px" }}>
          <h2 style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "2px", color: "#93b4e8", marginBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "6px" }}>
            Contact
          </h2>
          {[
            { label: "Email", val: personal.email },
            { label: "Phone", val: personal.phone },
            { label: "Location", val: personal.location },
            { label: "Website", val: personal.website },
            { label: "LinkedIn", val: personal.linkedin },
          ].filter(i => i.val).map(item => (
            <div key={item.label} style={{ marginBottom: "8px" }}>
              <p style={{ fontSize: "9px", textTransform: "uppercase", color: "#93b4e8", marginBottom: "1px" }}>{item.label}</p>
              <p style={{ fontSize: "11px", color: "#e0e7ff", wordBreak: "break-all" }}>{item.val}</p>
            </div>
          ))}
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div>
            <h2 style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "2px", color: "#93b4e8", marginBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "6px" }}>
              Skills
            </h2>
            {skills.map((skill) => (
              <div key={skill.id} style={{ marginBottom: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                  <span style={{ fontSize: "11px", color: "#e0e7ff" }}>{skill.name}</span>
                </div>
                <div style={{ backgroundColor: "rgba(255,255,255,0.15)", height: "4px", borderRadius: "2px" }}>
                  <div style={{ backgroundColor: "#5b9bd5", height: "4px", borderRadius: "2px", width: `${(skill.level / 5) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right Main */}
      <div style={{ flex: 1, padding: "40px 36px" }}>
        {/* Summary */}
        {personal.summary && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontSize: "14px", fontWeight: "700", color: "#1a2744", textTransform: "uppercase", letterSpacing: "1px", borderLeft: "3px solid #1a2744", paddingLeft: "10px", marginBottom: "10px" }}>
              Profile
            </h2>
            <p style={{ fontSize: "11px", lineHeight: "1.7", color: "#555" }}>{personal.summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontSize: "14px", fontWeight: "700", color: "#1a2744", textTransform: "uppercase", letterSpacing: "1px", borderLeft: "3px solid #1a2744", paddingLeft: "10px", marginBottom: "14px" }}>
              Experience
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <p style={{ fontSize: "13px", fontWeight: "600", color: "#1a2744" }}>{exp.position}</p>
                    <p style={{ fontSize: "11px", color: "#5b9bd5", fontWeight: "500" }}>{exp.company}</p>
                  </div>
                  <span style={{ fontSize: "10px", color: "#999", whiteSpace: "nowrap", marginLeft: "8px" }}>
                    {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                {exp.description && (
                  <p style={{ fontSize: "10.5px", lineHeight: "1.6", color: "#555", marginTop: "6px", whiteSpace: "pre-line" }}>
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontSize: "14px", fontWeight: "700", color: "#1a2744", textTransform: "uppercase", letterSpacing: "1px", borderLeft: "3px solid #1a2744", paddingLeft: "10px", marginBottom: "14px" }}>
              Education
            </h2>
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p style={{ fontSize: "13px", fontWeight: "600", color: "#1a2744" }}>{edu.school}</p>
                  <span style={{ fontSize: "10px", color: "#999" }}>{edu.startDate} — {edu.endDate}</span>
                </div>
                <p style={{ fontSize: "11px", color: "#555" }}>
                  {edu.degree}{edu.field ? ` in ${edu.field}` : ""}
                  {edu.gpa ? ` • GPA ${edu.gpa}` : ""}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div>
            <h2 style={{ fontSize: "14px", fontWeight: "700", color: "#1a2744", textTransform: "uppercase", letterSpacing: "1px", borderLeft: "3px solid #1a2744", paddingLeft: "10px", marginBottom: "14px" }}>
              Projects
            </h2>
            {projects.map((proj) => (
              <div key={proj.id} style={{ marginBottom: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p style={{ fontSize: "12px", fontWeight: "600", color: "#1a2744" }}>{proj.name}</p>
                  {proj.url && <span style={{ fontSize: "10px", color: "#5b9bd5" }}>{proj.url}</span>}
                </div>
                <p style={{ fontSize: "10.5px", lineHeight: "1.5", color: "#555", marginTop: "2px" }}>{proj.description}</p>
                {proj.technologies && <p style={{ fontSize: "10px", color: "#888", fontStyle: "italic" }}>Stack: {proj.technologies}</p>}
              </div>
            ))}
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontSize: "14px", fontWeight: "700", color: "#1a2744", textTransform: "uppercase", letterSpacing: "1px", borderLeft: "3px solid #1a2744", paddingLeft: "10px", marginBottom: "14px" }}>
              Certifications
            </h2>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "12px", fontWeight: "600", color: "#1a2744" }}>{cert.name}</p>
                <p style={{ fontSize: "11px", color: "#5b9bd5" }}>{cert.issuer} • {cert.date}</p>
                {cert.credentialId && <p style={{ fontSize: "10px", color: "#999" }}>ID: {cert.credentialId}</p>}
              </div>
            ))}
          </div>
        )}

        {/* References */}
        {references.length > 0 && (
          <div>
            <h2 style={{ fontSize: "14px", fontWeight: "700", color: "#1a2744", textTransform: "uppercase", letterSpacing: "1px", borderLeft: "3px solid #1a2744", paddingLeft: "10px", marginBottom: "14px" }}>
              References
            </h2>
            {references.map((ref) => (
              <div key={ref.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "12px", fontWeight: "600", color: "#1a2744" }}>{ref.name}</p>
                <p style={{ fontSize: "11px", color: "#555" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                {ref.relationship && <p style={{ fontSize: "10px", color: "#5b9bd5", fontStyle: "italic" }}>{ref.relationship}</p>}
                {ref.email && <p style={{ fontSize: "10px", color: "#999" }}>{ref.email}</p>}
                {ref.phone && <p style={{ fontSize: "10px", color: "#999" }}>{ref.phone}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};