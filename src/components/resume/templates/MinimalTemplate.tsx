import { ResumeData, ResumeCustomization } from "@/types/resume";
import { Briefcase, GraduationCap, Wrench, FolderGit, Award, BadgeCheck, Languages, ListPlus, Users } from "lucide-react";
import { Bullets, certItems, dateRange, join, languageLine, licenceItems } from "./shared";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const MinimalTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references, licences, languages, custom } = data;
  const tc = customization?.textColor || "#1a1a1a";
  const bg = customization?.backgroundColor || "#ffffff";
  const hf = customization?.headingFont || "'Resume Arimo', sans-serif";
  const bf = customization?.bodyFont || "'Resume Arimo', sans-serif";
  const accent = customization?.primaryColor || "#737373";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, padding: "60px 64px", width: "794px", minHeight: "1123px", boxSizing: "border-box" }}>
      <div style={{ marginBottom: "32px", display: "flex", alignItems: "center", gap: "20px" }}>
        {personal.photo && <img src={personal.photo} alt="" style={{ width: "72px", height: "72px", borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />}
        <div>
          <h1 style={{ fontFamily: hf, fontSize: "42px", fontWeight: "200", letterSpacing: "-1px", margin: "0 0 4px 0", color: tc }}>{personal.name || "Your Name"}</h1>
          {personal.title && <p style={{ fontSize: "16px", fontWeight: "400", color: accent, marginBottom: "12px" }}>{personal.title}</p>}
          <div style={{ height: "1px", backgroundColor: customization?.primaryColor || "#e0e0e0", marginBottom: "12px" }} />
          <div style={{ display: "flex", gap: "20px", fontSize: "13px", color: accent, flexWrap: "wrap" }}>
            {personal.email && <span>{personal.email}</span>}
            {personal.phone && <span>{personal.phone}</span>}
            {personal.location && <span>{personal.location}</span>}
            {personal.website && <span>{personal.website}</span>}
            {personal.linkedin && <span>{personal.linkedin}</span>}
          </div>
        </div>
      </div>

      {personal.summary && (
        <div data-section="summary" style={{ marginBottom: "28px" }}>
          <Bullets text={personal.summary} style={{ fontSize: "14px", lineHeight: "1.8", color: customization?.textColor ? tc : "#555" }} />
        </div>
      )}


      {experience.length > 0 && (
        <div data-section="experience" style={{ marginBottom: "28px" }}>
          <div style={{ height: "1px", backgroundColor: customization?.primaryColor || "#f0f0f0", marginBottom: "28px" }} />
          <h2 style={{ fontFamily: hf, fontSize: "12px", textTransform: "uppercase", letterSpacing: "3px", color: accent, marginBottom: "16px", fontWeight: "500", display: "flex", alignItems: "center", gap: "6px" }}>
            <Briefcase size={12} strokeWidth={2.5} /> Experience
          </h2>
          {experience.map((exp, i) => (
            <div key={exp.id} style={{ marginBottom: i < experience.length - 1 ? "20px" : "0", display: "grid", gridTemplateColumns: "130px 1fr", gap: "20px" }}>
              <div>
                <p style={{ fontSize: "12px", color: accent }}>{exp.startDate} —<br />{exp.current ? "Present" : exp.endDate}</p>
                <p style={{ fontSize: "13px", color: accent, marginTop: "4px" }}>{exp.company}</p>
              </div>
              <div>
                <p style={{ fontSize: "14px", fontWeight: "500" }}>{exp.position}</p>
                {exp.description && <Bullets text={exp.description} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#666", marginTop: "4px" }} />}
              </div>
            </div>
          ))}
        </div>
      )}


      {education.length > 0 && (
        <div data-section="education" style={{ marginBottom: "28px" }}>
          <div style={{ height: "1px", backgroundColor: customization?.primaryColor || "#f0f0f0", marginBottom: "28px" }} />
          <h2 style={{ fontFamily: hf, fontSize: "12px", textTransform: "uppercase", letterSpacing: "3px", color: accent, marginBottom: "16px", fontWeight: "500", display: "flex", alignItems: "center", gap: "6px" }}>
            <GraduationCap size={12} strokeWidth={2.5} /> Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} style={{ display: "grid", gridTemplateColumns: "130px 1fr", gap: "20px", marginBottom: "12px" }}>
              <p style={{ fontSize: "12px", color: accent }}>{dateRange(edu)}</p>
              <div>
                <p style={{ fontSize: "14px", fontWeight: "500" }}>{edu.school}</p>
                <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#666" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}{edu.gpa ? ` • GPA ${edu.gpa}` : ""}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {skills.length > 0 && (
        <div data-section="skills" style={{ marginBottom: "28px" }}>
          <div style={{ height: "1px", backgroundColor: customization?.primaryColor || "#f0f0f0", marginBottom: "28px" }} />
          <h2 style={{ fontFamily: hf, fontSize: "12px", textTransform: "uppercase", letterSpacing: "3px", color: accent, marginBottom: "16px", fontWeight: "500", display: "flex", alignItems: "center", gap: "6px" }}>
            <Wrench size={12} strokeWidth={2.5} /> Skills
          </h2>
          <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#666", lineHeight: "1.8" }}>{skills.map(s => s.name).join("  ·  ")}</p>
        </div>
      )}

      {projects.length > 0 && (
        <div data-section="projects">
          <div style={{ height: "1px", backgroundColor: customization?.primaryColor || "#f0f0f0", marginBottom: "28px" }} />
          <h2 style={{ fontFamily: hf, fontSize: "12px", textTransform: "uppercase", letterSpacing: "3px", color: accent, marginBottom: "16px", fontWeight: "500", display: "flex", alignItems: "center", gap: "6px" }}>
            <FolderGit size={12} strokeWidth={2.5} /> Projects
          </h2>
          {projects.map((proj) => (
            <div key={proj.id} style={{ marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                <p style={{ fontSize: "14px", fontWeight: "500" }}>{proj.name}</p>
                {proj.url && <span style={{ fontSize: "12px", color: accent }}>{proj.url}</span>}
              </div>
              {proj.description && <Bullets text={proj.description} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#666" }} />}
              {proj.technologies && <p style={{ fontSize: "12px", color: accent, marginTop: "2px" }}>{proj.technologies}</p>}
            </div>
          ))}
        </div>
      )}

      {licences.length > 0 && (
        <div data-section="licences">
          <div style={{ height: "1px", backgroundColor: customization?.primaryColor || "#f0f0f0", marginBottom: "28px" }} />
          <h2 style={{ fontFamily: hf, fontSize: "12px", textTransform: "uppercase", letterSpacing: "3px", color: accent, marginBottom: "16px", fontWeight: "500", display: "flex", alignItems: "center", gap: "6px" }}>
            <BadgeCheck size={12} strokeWidth={2.5} /> Licences &amp; Ratings
          </h2>
          {licenceItems(licences).map((cert) => (
            <div key={cert.id} style={{ display: "grid", gridTemplateColumns: "130px 1fr", gap: "20px", marginBottom: "12px" }}>
              <p style={{ fontSize: "12px", color: accent }}>{cert.date}</p>
              <div>
                <p style={{ fontSize: "14px", fontWeight: "500" }}>{cert.name}</p>
                <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#666" }}>{cert.issuer}</p>
                {cert.credentialId && <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#666" }}>No. {cert.credentialId}</p>}
                {cert.detail && <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#666" }}>{cert.detail}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
      {certifications.length > 0 && (
        <div data-section="certifications">
          <div style={{ height: "1px", backgroundColor: customization?.primaryColor || "#f0f0f0", marginBottom: "28px" }} />
          <h2 style={{ fontFamily: hf, fontSize: "12px", textTransform: "uppercase", letterSpacing: "3px", color: accent, marginBottom: "16px", fontWeight: "500", display: "flex", alignItems: "center", gap: "6px" }}>
            <Award size={12} strokeWidth={2.5} /> Certifications
          </h2>
          {certItems(certifications).map((cert) => (
            <div key={cert.id} style={{ display: "grid", gridTemplateColumns: "130px 1fr", gap: "20px", marginBottom: "12px" }}>
              <p style={{ fontSize: "12px", color: accent }}>{cert.date}</p>
              <div>
                <p style={{ fontSize: "14px", fontWeight: "500" }}>{cert.name}</p>
                <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#666" }}>{cert.issuer}</p>
                {cert.credentialId && <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#666" }}>No. {cert.credentialId}</p>}
                {cert.detail && <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#666" }}>{cert.detail}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
      {languages.length > 0 && (
        <div data-section="languages">
          <div style={{ height: "1px", backgroundColor: customization?.primaryColor || "#f0f0f0", marginBottom: "28px" }} />
          <h2 style={{ fontFamily: hf, fontSize: "12px", textTransform: "uppercase", letterSpacing: "3px", color: accent, marginBottom: "16px", fontWeight: "500", display: "flex", alignItems: "center", gap: "6px" }}>
            <Languages size={12} strokeWidth={2.5} /> Languages
          </h2>
          <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#666", marginBottom: "16px" }}>{languageLine(languages)}</p>
        </div>
      )}

      {custom.map((s) => (
        <div key={s.id} data-section={`custom:${s.id}`}>
          <div style={{ height: "1px", backgroundColor: customization?.primaryColor || "#f0f0f0", marginBottom: "28px" }} />
          <h2 style={{ fontFamily: hf, fontSize: "12px", textTransform: "uppercase", letterSpacing: "3px", color: accent, marginBottom: "16px", fontWeight: "500", display: "flex", alignItems: "center", gap: "6px" }}>
            <ListPlus size={12} strokeWidth={2.5} /> {s.title}
          </h2>
          <Bullets text={s.text} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#666", marginTop: "4px" }} />
        </div>
      ))}
      {references.length > 0 && (
        <div data-section="references">
          <div style={{ height: "1px", backgroundColor: customization?.primaryColor || "#f0f0f0", marginBottom: "28px" }} />
          <h2 style={{ fontFamily: hf, fontSize: "12px", textTransform: "uppercase", letterSpacing: "3px", color: accent, marginBottom: "16px", fontWeight: "500", display: "flex", alignItems: "center", gap: "6px" }}>
            <Users size={12} strokeWidth={2.5} /> References
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            {references.map((ref) => (
              <div key={ref.id}>
                <p style={{ fontSize: "14px", fontWeight: "500" }}>{ref.name}</p>
                <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#666" }}>{join([ref.title, ref.company], ", ")}</p>
                {ref.email && <p style={{ fontSize: "12px", color: accent }}>{ref.email}</p>}
                {ref.relationship && <p style={{ fontSize: "12px", color: accent }}>{ref.relationship}</p>}
                {ref.phone && <p style={{ fontSize: "12px", color: accent }}>{ref.phone}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};