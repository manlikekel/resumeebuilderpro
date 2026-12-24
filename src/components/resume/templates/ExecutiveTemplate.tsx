import { ResumeData, ResumeCustomization } from "@/types/resume";
import { User, Briefcase, GraduationCap, Wrench, FolderGit, Award, BadgeCheck, Languages, ListPlus, Users } from "lucide-react";
import { Bullets, certItems, dateRange, join, languageLine, licenceItems } from "./shared";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const ExecutiveTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references, licences, languages, custom } = data;
  const pc = customization?.primaryColor || "#d4af37";
  const tc = customization?.textColor || "#1a1a1a";
  const bg = customization?.backgroundColor || "#ffffff";
  const hf = customization?.headingFont || "'Resume Gelasio', serif";
  const bf = customization?.bodyFont || "'Resume Gelasio', serif";
  const headerBg = customization?.backgroundColor ? tc : "#1c2536";
  const headerText = customization?.backgroundColor ? bg : "#ffffff";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box" }}>
      <div style={{ backgroundColor: headerBg, padding: "40px 56px", color: headerText }}>
        <div style={{ borderBottom: `1px solid ${pc}50`, paddingBottom: "16px", marginBottom: "16px", display: "flex", alignItems: "center", gap: "20px" }}>
          {personal.photo && <img src={personal.photo} alt="" style={{ width: "76px", height: "76px", borderRadius: "50%", objectFit: "cover", border: `2px solid ${pc}`, flexShrink: 0 }} />}
          <div>
            <h1 style={{ fontFamily: hf, fontSize: "32px", fontWeight: "700", color: headerText, letterSpacing: "1px", margin: "0 0 6px" }}>{personal.name || "Your Name"}</h1>
            {personal.title && <p style={{ fontSize: "16px", color: pc, letterSpacing: "2px", textTransform: "uppercase", fontWeight: "400" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ display: "flex", gap: "24px", fontSize: "13px", color: customization?.backgroundColor ? `${headerText}aa` : "#94a3b8", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
          {personal.website && <span>{personal.website}</span>}
        </div>
      </div>

      <div style={{ padding: "36px 56px" }}>
        {personal.summary && (
          <div data-section="summary" style={{ marginBottom: "28px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <User size={14} strokeWidth={2.5} /> Executive Summary
            </h2>
            <div style={{ height: "1px", backgroundColor: "#e2e8f0", marginBottom: "12px" }} />
            <Bullets text={personal.summary} style={{ fontSize: "13px", lineHeight: "1.8", color: customization?.textColor ? tc : "#444", fontStyle: "italic" }} />
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "36px" }}>
          <div>
            {experience.length > 0 && (
              <div data-section="experience">
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Briefcase size={14} strokeWidth={2.5} /> Professional Experience
            </h2>
            <div style={{ height: "1px", backgroundColor: "#e2e8f0", marginBottom: "16px" }} />
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "2px" }}>
                  <p style={{ fontSize: "14px", fontWeight: "700", color: headerBg }}>{exp.position}</p>
                  <span style={{ fontSize: "12px", color: "#64748b" }}>{dateRange(exp)}</span>
                </div>
                <p style={{ fontSize: "13px", color: pc, fontWeight: "600", marginBottom: "6px" }}>{exp.company}</p>
                {exp.description && <Bullets text={exp.description} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555" }} />}
              </div>
            ))}
              </div>
            )}
            {projects.length > 0 && (
              <div data-section="projects" style={{ marginTop: "20px" }}>
                <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <FolderGit size={14} strokeWidth={2.5} /> Key Projects
                </h2>
                <div style={{ height: "1px", backgroundColor: "#e2e8f0", marginBottom: "16px" }} />
                {projects.map((proj) => (
                  <div key={proj.id} style={{ marginBottom: "14px" }}>
                    <p style={{ fontSize: "14px", fontWeight: "600", color: headerBg }}>{proj.name}</p>
                    {proj.description && <Bullets text={proj.description} style={{ fontSize: "13px", lineHeight: "1.5", color: customization?.textColor ? tc : "#555" }} />}
                    {proj.technologies && <p style={{ fontSize: "13px", lineHeight: "1.5", color: customization?.textColor ? tc : "#555", fontStyle: "italic" }}>{proj.technologies}</p>}
                    {proj.url && <p style={{ fontSize: "13px", lineHeight: "1.5", color: customization?.textColor ? tc : "#555" }}>{proj.url}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {education.length > 0 && (
              <div data-section="education" style={{ marginBottom: "24px" }}>
                <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <GraduationCap size={14} strokeWidth={2.5} /> Education
                </h2>
                <div style={{ height: "1px", backgroundColor: "#e2e8f0", marginBottom: "16px" }} />
                {education.map((edu) => (
                  <div key={edu.id} style={{ marginBottom: "14px" }}>
                    <p style={{ fontSize: "14px", fontWeight: "600", color: headerBg }}>{edu.school}</p>
                    <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#555" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                    <p style={{ fontSize: "12px", color: "#64748b" }}>{dateRange(edu)}</p>
                    {edu.gpa && <p style={{ fontSize: "12px", color: pc }}>GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            )}
            {skills.length > 0 && (
              <div data-section="skills">
                <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Wrench size={14} strokeWidth={2.5} /> Core Competencies
                </h2>
                <div style={{ height: "1px", backgroundColor: "#e2e8f0", marginBottom: "16px" }} />
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {skills.map((skill) => (
                    <span key={skill.id} style={{ border: `1px solid ${pc}`, color: headerBg, fontSize: "12px", padding: "3px 8px", letterSpacing: "0.5px" }}>{skill.name}</span>
                  ))}
                </div>
              </div>
            )}
            {licences.length > 0 && (
              <div data-section="licences" style={{ marginTop: "20px" }}>
                <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <BadgeCheck size={14} strokeWidth={2.5} /> Licences &amp; Ratings
                </h2>
                <div style={{ height: "1px", backgroundColor: "#e2e8f0", marginBottom: "16px" }} />
                {licenceItems(licences).map((cert) => (
                  <div key={cert.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "13px", fontWeight: "600", color: headerBg }}>{cert.name}</p>
                    <p style={{ fontSize: "12px", color: pc }}>{join([cert.issuer, cert.date])}</p>
                    {cert.detail && <p style={{ fontSize: "12px", color: pc }}>{cert.detail}</p>}
                    {cert.credentialId && <p style={{ fontSize: "12px", color: "#64748b" }}>No. {cert.credentialId}</p>}
                  </div>
                ))}
              </div>
            )}
            {certifications.length > 0 && (
              <div data-section="certifications" style={{ marginTop: "20px" }}>
                <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Award size={14} strokeWidth={2.5} /> Certifications
                </h2>
                <div style={{ height: "1px", backgroundColor: "#e2e8f0", marginBottom: "16px" }} />
                {certItems(certifications).map((cert) => (
                  <div key={cert.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "13px", fontWeight: "600", color: headerBg }}>{cert.name}</p>
                    <p style={{ fontSize: "12px", color: pc }}>{join([cert.issuer, cert.date])}</p>
                    {cert.detail && <p style={{ fontSize: "12px", color: pc }}>{cert.detail}</p>}
                    {cert.credentialId && <p style={{ fontSize: "12px", color: "#64748b" }}>No. {cert.credentialId}</p>}
                  </div>
                ))}
              </div>
            )}
            {languages.length > 0 && (
              <div data-section="languages" style={{ marginTop: "20px" }}>
                <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Languages size={14} strokeWidth={2.5} /> Languages
                </h2>
                <div style={{ height: "1px", backgroundColor: "#e2e8f0", marginBottom: "16px" }} />
                <p style={{ fontSize: "12px", color: pc }}>{languageLine(languages)}</p>
              </div>
            )}
          </div>
        </div>
        {custom.map((s) => (
          <div key={s.id} data-section={`custom:${s.id}`} style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <ListPlus size={14} strokeWidth={2.5} /> {s.title}
            </h2>
            <div style={{ height: "1px", backgroundColor: "#e2e8f0", marginBottom: "16px" }} />
            <Bullets text={s.text} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555" }} />
          </div>
        ))}
        {references.length > 0 && (
          <div data-section="references" style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Users size={14} strokeWidth={2.5} /> References
            </h2>
            <div style={{ height: "1px", backgroundColor: "#e2e8f0", marginBottom: "16px" }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {references.map((ref) => (
                <div key={ref.id}>
                  <p style={{ fontSize: "13px", fontWeight: "600", color: headerBg }}>{ref.name}</p>
                  <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#555" }}>{join([ref.title, ref.company], ", ")}</p>
                  {ref.relationship && <p style={{ fontSize: "12px", color: pc, fontStyle: "italic" }}>{ref.relationship}</p>}
                  {ref.email && <p style={{ fontSize: "12px", color: "#64748b" }}>{ref.email}</p>}
                  {ref.phone && <p style={{ fontSize: "12px", color: "#64748b" }}>{ref.phone}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};