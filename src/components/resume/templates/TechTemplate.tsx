import { ResumeData, ResumeCustomization } from "@/types/resume";
import { Briefcase, GraduationCap, Wrench, FolderGit, Award, BadgeCheck, Languages, ListPlus, Users } from "lucide-react";
import { Bullets, certItems, dateRange, join, languageLine, licenceItems } from "./shared";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const TechTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references, licences, languages, custom } = data;
  const pc = customization?.primaryColor || "#3fb950";
  const tc = customization?.textColor || "#e0e0e0";
  const bg = customization?.backgroundColor || "#0d1117";
  const hf = customization?.headingFont || "'Resume Cousine', monospace";
  const bf = customization?.bodyFont || "'Resume Cousine', monospace";
  const accent2 = customization?.primaryColor ? pc : "#58a6ff";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box" }}>
      <div style={{ padding: "30px 40px", borderBottom: `1px solid ${pc}30` }}>
        <div style={{ display: "flex", gap: "6px", marginBottom: "16px" }}>
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#f85149" }} />
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#d29922" }} />
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: pc }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {personal.photo && <img src={personal.photo} alt="" style={{ width: "64px", height: "64px", borderRadius: "50%", objectFit: "cover", border: `2px solid ${pc}`, flexShrink: 0 }} />}
          <div>
            <p style={{ fontSize: "13px", color: pc }}><span style={{ color: `${pc}cc` }}>~/$</span> whoami</p>
            <h1 style={{ fontFamily: hf, fontSize: "26px", fontWeight: "700", color: customization?.textColor ? tc : "#f0f6fc", margin: "4px 0" }}>{personal.name || "Your Name"}</h1>
            {personal.title && <p style={{ fontSize: "14px", color: accent2 }}>// {personal.title}</p>}
          </div>
        </div>
        <div style={{ display: "flex", gap: "16px", fontSize: "12px", color: customization?.textColor ? tc : "#8b949e", marginTop: "12px", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.website && <span>{personal.website}</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
        </div>
      </div>

      <div style={{ padding: "24px 40px" }}>
        {personal.summary && (
          <div data-section="summary" style={{ marginBottom: "20px", padding: "12px 16px", backgroundColor: `${bg}ee`, borderLeft: `3px solid ${pc}`, borderRadius: "4px" }}>
            <Bullets text={personal.summary} style={{ fontSize: "13px", lineHeight: "1.7", color: customization?.textColor ? tc : "#c9d1d9" }} />
          </div>
        )}
        {skills.length > 0 && (
          <div data-section="skills" style={{ marginBottom: "20px" }}>
            <h2 style={{ fontSize: "13px", color: pc, marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Wrench size={13} strokeWidth={2.5} /> ## tech_stack
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {skills.map((s) => (
                <span key={s.id} style={{ backgroundColor: `${pc}20`, color: accent2, fontSize: "12px", padding: "3px 10px", borderRadius: "12px", border: `1px solid ${pc}40` }}>{s.name}</span>
              ))}
            </div>
          </div>
        )}
        {experience.length > 0 && (
          <div data-section="experience" style={{ marginBottom: "20px" }}>
            <h2 style={{ fontSize: "13px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Briefcase size={13} strokeWidth={2.5} /> ## experience
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "14px", paddingLeft: "12px", borderLeft: `2px solid ${pc}30` }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p style={{ fontSize: "14px", fontWeight: "600", color: customization?.textColor ? tc : "#f0f6fc" }}>{exp.position}</p>
                  <span style={{ fontSize: "12px", color: customization?.textColor ? tc : "#8b949e", backgroundColor: `${pc}20`, padding: "2px 8px", borderRadius: "8px" }}>{dateRange(exp)}</span>
                </div>
                <p style={{ fontSize: "13px", color: accent2, marginBottom: "4px" }}>{exp.company}</p>
                {exp.description && <Bullets text={exp.description} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#8b949e" }} />}
              </div>
            ))}
          </div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          <div>
            {education.length > 0 && (
              <div data-section="education">
                <h2 style={{ fontSize: "13px", color: pc, marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <GraduationCap size={13} strokeWidth={2.5} /> ## education
                </h2>
                {education.map((edu) => (
                  <div key={edu.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "13px", fontWeight: "600", color: customization?.textColor ? tc : "#f0f6fc" }}>{edu.school}</p>
                    <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#c9d1d9" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}{edu.gpa ? ` • GPA ${edu.gpa}` : ""}</p>
                    <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#8b949e" }}>{dateRange(edu)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {projects.length > 0 && (
              <div data-section="projects">
                <h2 style={{ fontSize: "13px", color: pc, marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <FolderGit size={13} strokeWidth={2.5} /> ## projects
                </h2>
                {projects.map((p) => (
                  <div key={p.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "13px", fontWeight: "600", color: customization?.textColor ? tc : "#f0f6fc" }}>{p.name}</p>
                    {p.description && <Bullets text={p.description} style={{ fontSize: "12px", color: customization?.textColor ? tc : "#8b949e", lineHeight: "1.5" }} />}
                    {p.url && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#8b949e", lineHeight: "1.5" }}>{p.url}</p>}
                    {p.technologies && <p style={{ fontSize: "12px", color: accent2 }}>[{p.technologies}]</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        {licences.length > 0 && (
          <div data-section="licences" style={{ marginTop: "16px" }}>
            <h2 style={{ fontSize: "13px", color: pc, marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
              <BadgeCheck size={13} strokeWidth={2.5} /> ## licences &amp; ratings
            </h2>
            {licenceItems(licences).map((cert) => (
              <div key={cert.id} style={{ marginBottom: "8px", paddingLeft: "12px", borderLeft: `2px solid ${pc}30` }}>
                <p style={{ fontSize: "13px", fontWeight: "600", color: customization?.textColor ? tc : "#f0f6fc" }}>{cert.name}</p>
                <p style={{ fontSize: "12px", color: accent2 }}>{join([cert.issuer, cert.date])}</p>
                {cert.detail && <p style={{ fontSize: "12px", color: accent2 }}>{cert.detail}</p>}
                {cert.credentialId && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#8b949e" }}>No. {cert.credentialId}</p>}
              </div>
            ))}
          </div>
        )}
        {certifications.length > 0 && (
          <div data-section="certifications" style={{ marginTop: "16px" }}>
            <h2 style={{ fontSize: "13px", color: pc, marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Award size={13} strokeWidth={2.5} /> ## certifications
            </h2>
            {certItems(certifications).map((cert) => (
              <div key={cert.id} style={{ marginBottom: "8px", paddingLeft: "12px", borderLeft: `2px solid ${pc}30` }}>
                <p style={{ fontSize: "13px", fontWeight: "600", color: customization?.textColor ? tc : "#f0f6fc" }}>{cert.name}</p>
                <p style={{ fontSize: "12px", color: accent2 }}>{join([cert.issuer, cert.date])}</p>
                {cert.detail && <p style={{ fontSize: "12px", color: accent2 }}>{cert.detail}</p>}
                {cert.credentialId && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#8b949e" }}>No. {cert.credentialId}</p>}
              </div>
            ))}
          </div>
        )}
        {languages.length > 0 && (
          <div data-section="languages" style={{ marginTop: "16px" }}>
            <h2 style={{ fontSize: "13px", color: pc, marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Languages size={13} strokeWidth={2.5} /> ## languages
            </h2>
            <p style={{ fontSize: "12px", color: accent2 }}>{languageLine(languages)}</p>
          </div>
        )}
        {custom.map((s) => (
          <div key={s.id} data-section={`custom:${s.id}`} style={{ marginTop: "16px" }}>
            <h2 style={{ fontSize: "13px", color: pc, marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
              <ListPlus size={13} strokeWidth={2.5} /> ## {s.title}
            </h2>
            <Bullets text={s.text} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#8b949e" }} />
          </div>
        ))}
        {references.length > 0 && (
          <div data-section="references" style={{ marginTop: "16px" }}>
            <h2 style={{ fontSize: "13px", color: pc, marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Users size={13} strokeWidth={2.5} /> ## references
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {references.map((ref) => (
                <div key={ref.id} style={{ padding: "8px 12px", backgroundColor: `${bg}ee`, borderRadius: "4px" }}>
                  <p style={{ fontSize: "13px", fontWeight: "600", color: customization?.textColor ? tc : "#f0f6fc" }}>{ref.name}</p>
                  <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#8b949e" }}>{ref.title}{ref.company ? ` @ ${ref.company}` : ""}</p>
                  {ref.email && <p style={{ fontSize: "12px", color: accent2 }}>{ref.email}</p>}
                  {ref.relationship && <p style={{ fontSize: "12px", color: accent2 }}>{ref.relationship}</p>}
                  {ref.phone && <p style={{ fontSize: "12px", color: accent2 }}>{ref.phone}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};