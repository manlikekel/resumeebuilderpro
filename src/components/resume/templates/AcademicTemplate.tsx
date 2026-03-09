import { ResumeData, ResumeCustomization } from "@/types/resume";
import { User, Briefcase, GraduationCap, Wrench, FolderGit, Award, Users } from "lucide-react";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const AcademicTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;
  const tc = customization?.textColor || "#222";
  const bg = customization?.backgroundColor || "#fff";
  const hf = customization?.headingFont || "'Times New Roman', 'Georgia', serif";
  const bf = customization?.bodyFont || "'Times New Roman', 'Georgia', serif";
  const borderColor = customization?.primaryColor || "#222";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box", padding: "50px 60px" }}>
      <div style={{ textAlign: "center", marginBottom: "16px" }}>
        {personal.photo && <img src={personal.photo} alt="" style={{ width: "72px", height: "72px", borderRadius: "50%", objectFit: "cover", margin: "0 auto 10px", display: "block" }} />}
        <h1 style={{ fontFamily: hf, fontSize: "26px", fontWeight: "700", margin: "0 0 2px" }}>{personal.name || "Your Name"}</h1>
        {personal.title && <p style={{ fontSize: "14px", color: customization?.textColor ? tc : "#555", fontStyle: "italic" }}>{personal.title}</p>}
        <div style={{ display: "flex", justifyContent: "center", gap: "14px", fontSize: "10px", color: customization?.textColor ? tc : "#666", marginTop: "8px", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>• {personal.phone}</span>}
          {personal.location && <span>• {personal.location}</span>}
          {personal.website && <span>• {personal.website}</span>}
        </div>
      </div>
      <div style={{ height: "2px", backgroundColor: borderColor, marginBottom: "16px" }} />

      {personal.summary && (
        <div style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", marginBottom: "6px", display: "flex", alignItems: "center", gap: "6px" }}>
            <User size={14} strokeWidth={2.5} /> Research Interests
          </h2>
          <p style={{ fontSize: "11px", lineHeight: "1.7", color: customization?.textColor ? tc : "#444" }}>{personal.summary}</p>
        </div>
      )}
      {education.length > 0 && (
        <div style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <GraduationCap size={14} strokeWidth={2.5} /> Education
          </h2>
          <div style={{ height: "1px", backgroundColor: `${borderColor}60`, marginBottom: "8px" }} />
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: "10px", display: "flex", justifyContent: "space-between" }}>
              <div>
                <p style={{ fontSize: "12px", fontWeight: "700" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                <p style={{ fontSize: "11px", fontStyle: "italic", color: customization?.textColor ? tc : "#555" }}>{edu.school}</p>
                {edu.gpa && <p style={{ fontSize: "10px", color: customization?.textColor ? tc : "#777" }}>GPA: {edu.gpa}</p>}
              </div>
              <span style={{ fontSize: "10px", color: customization?.textColor ? tc : "#888" }}>{edu.startDate} — {edu.endDate}</span>
            </div>
          ))}
        </div>
      )}
      {experience.length > 0 && (
        <div style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Briefcase size={14} strokeWidth={2.5} /> Professional Experience
          </h2>
          <div style={{ height: "1px", backgroundColor: `${borderColor}60`, marginBottom: "8px" }} />
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <p style={{ fontSize: "12px", fontWeight: "700" }}>{exp.position}</p>
                  <p style={{ fontSize: "11px", fontStyle: "italic", color: customization?.textColor ? tc : "#555" }}>{exp.company}</p>
                </div>
                <span style={{ fontSize: "10px", color: customization?.textColor ? tc : "#888" }}>{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
              </div>
              {exp.description && <p style={{ fontSize: "10.5px", lineHeight: "1.6", color: customization?.textColor ? tc : "#444", whiteSpace: "pre-line", marginTop: "4px" }}>{exp.description}</p>}
            </div>
          ))}
        </div>
      )}
      {projects.length > 0 && (
        <div style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <FolderGit size={14} strokeWidth={2.5} /> Publications & Projects
          </h2>
          <div style={{ height: "1px", backgroundColor: `${borderColor}60`, marginBottom: "8px" }} />
          {projects.map((p) => (
            <div key={p.id} style={{ marginBottom: "8px" }}>
              <p style={{ fontSize: "11px" }}><strong>{p.name}</strong> — {p.description}</p>
              {p.url && <p style={{ fontSize: "9.5px", color: customization?.textColor ? tc : "#555", fontStyle: "italic" }}>{p.url}</p>}
            </div>
          ))}
        </div>
      )}
      {skills.length > 0 && (
        <div style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Wrench size={14} strokeWidth={2.5} /> Technical Skills
          </h2>
          <div style={{ height: "1px", backgroundColor: `${borderColor}60`, marginBottom: "8px" }} />
          <p style={{ fontSize: "10.5px", lineHeight: "1.6", color: customization?.textColor ? tc : "#444" }}>{skills.map((s) => s.name).join(" • ")}</p>
        </div>
      )}
      {certifications.length > 0 && (
        <div style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Award size={14} strokeWidth={2.5} /> Certifications & Licenses
          </h2>
          <div style={{ height: "1px", backgroundColor: `${borderColor}60`, marginBottom: "8px" }} />
          {certifications.map((cert) => (
            <div key={cert.id} style={{ marginBottom: "8px", display: "flex", justifyContent: "space-between" }}>
              <div>
                <p style={{ fontSize: "12px", fontWeight: "700" }}>{cert.name}</p>
                <p style={{ fontSize: "11px", fontStyle: "italic", color: customization?.textColor ? tc : "#555" }}>{cert.issuer}</p>
              </div>
              <span style={{ fontSize: "10px", color: customization?.textColor ? tc : "#888" }}>{cert.date}</span>
            </div>
          ))}
        </div>
      )}
      {references.length > 0 && (
        <div>
          <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Users size={14} strokeWidth={2.5} /> References
          </h2>
          <div style={{ height: "1px", backgroundColor: `${borderColor}60`, marginBottom: "8px" }} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            {references.map((ref) => (
              <div key={ref.id}>
                <p style={{ fontSize: "11px", fontWeight: "700" }}>{ref.name}</p>
                <p style={{ fontSize: "10.5px", color: customization?.textColor ? tc : "#555" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                {ref.relationship && <p style={{ fontSize: "10px", color: customization?.textColor ? tc : "#777", fontStyle: "italic" }}>{ref.relationship}</p>}
                {ref.email && <p style={{ fontSize: "10px", color: customization?.textColor ? tc : "#666" }}>{ref.email}</p>}
                {ref.phone && <p style={{ fontSize: "10px", color: customization?.textColor ? tc : "#666" }}>{ref.phone}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
