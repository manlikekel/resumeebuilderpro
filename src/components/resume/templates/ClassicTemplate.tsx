import { ResumeData, ResumeCustomization } from "@/types/resume";
import { User, Briefcase, GraduationCap, Wrench, FolderGit, Award, BadgeCheck, Languages, ListPlus, Users } from "lucide-react";
import { Bullets, certItems, dateRange, join, languageLine, licenceItems } from "./shared";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const ClassicTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references, licences, languages, custom } = data;
  const pc = customization?.primaryColor || "#1a1a1a";
  const tc = customization?.textColor || "#1a1a1a";
  const bg = customization?.backgroundColor || "#ffffff";
  const hf = customization?.headingFont || "'Resume Gelasio', serif";
  const bf = customization?.bodyFont || "'Resume Gelasio', serif";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, padding: "48px 56px", width: "794px", minHeight: "1123px", boxSizing: "border-box", lineHeight: "1.5" }}>
      <div style={{ textAlign: "center", marginBottom: "24px", borderBottom: `2px solid ${pc}`, paddingBottom: "16px" }}>
        {personal.photo && <img src={personal.photo} alt="" style={{ width: "72px", height: "72px", borderRadius: "50%", objectFit: "cover", margin: "0 auto 12px", display: "block" }} />}
        <h1 style={{ fontFamily: hf, fontSize: "28px", fontWeight: "bold", letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 4px 0" }}>{personal.name || "Your Name"}</h1>
        {personal.title && <p style={{ fontSize: "16px", color: customization?.textColor ? tc : "#555", marginBottom: "8px", fontStyle: "italic" }}>{personal.title}</p>}
        <div style={{ display: "flex", justifyContent: "center", columnGap: "9px", fontSize: "13px", color: customization?.textColor ? tc : "#444", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && personal.email && <span>|</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && (personal.email || personal.phone) && <span>|</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.linkedin && (personal.email || personal.phone || personal.location) && <span>|</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
          {personal.website && (personal.email || personal.phone || personal.location || personal.linkedin) && <span>|</span>}
          {personal.website && <span>{personal.website}</span>}
        </div>
      </div>

      {personal.summary && (
        <div data-section="summary" style={{ marginBottom: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: `1px solid ${pc}`, paddingBottom: "4px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <User size={15} strokeWidth={2.5} /> Professional Summary
          </h2>
          <Bullets text={personal.summary} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#333" }} />
        </div>
      )}

      {experience.length > 0 && (
        <div data-section="experience" style={{ marginBottom: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: `1px solid ${pc}`, paddingBottom: "4px", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Briefcase size={15} strokeWidth={2.5} /> Experience
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "2px" }}>
                <div>
                  <span style={{ fontSize: "14px", fontWeight: "bold" }}>{exp.position}</span>
                  <span style={{ fontSize: "13px", color: customization?.textColor ? tc : "#555", marginLeft: "6px" }}>— {exp.company}</span>
                </div>
                <span style={{ fontSize: "12px", color: customization?.textColor ? tc : "#666" }}>{dateRange(exp)}</span>
              </div>
              {exp.description && <Bullets text={exp.description} style={{ fontSize: "13px", lineHeight: "1.5", color: customization?.textColor ? tc : "#444", marginTop: "4px" }} />}
            </div>
          ))}
        </div>
      )}

      {education.length > 0 && (
        <div data-section="education" style={{ marginBottom: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: `1px solid ${pc}`, paddingBottom: "4px", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <GraduationCap size={15} strokeWidth={2.5} /> Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: "14px", fontWeight: "bold" }}>{edu.school}</span>
                <span style={{ fontSize: "12px", color: customization?.textColor ? tc : "#666" }}>{dateRange(edu)}</span>
              </div>
              <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#555" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}{edu.gpa ? ` • GPA: ${edu.gpa}` : ""}</p>
            </div>
          ))}
        </div>
      )}

      {skills.length > 0 && (
        <div data-section="skills" style={{ marginBottom: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: `1px solid ${pc}`, paddingBottom: "4px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Wrench size={15} strokeWidth={2.5} /> Skills
          </h2>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: customization?.textColor ? tc : "#333" }}>{skills.map(s => s.name).join(" • ")}</p>
        </div>
      )}

      {projects.length > 0 && (
        <div data-section="projects" style={{ marginBottom: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: `1px solid ${pc}`, paddingBottom: "4px", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <FolderGit size={15} strokeWidth={2.5} /> Projects
          </h2>
          {projects.map((proj) => (
            <div key={proj.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: "14px", fontWeight: "bold" }}>{proj.name}</span>
                {proj.url && <span style={{ fontSize: "12px", color: customization?.textColor ? tc : "#666" }}>{proj.url}</span>}
              </div>
              {proj.description && <Bullets text={proj.description} style={{ fontSize: "13px", lineHeight: "1.5", color: customization?.textColor ? tc : "#444", marginTop: "2px" }} />}
              {proj.technologies && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#666", fontStyle: "italic" }}>Technologies: {proj.technologies}</p>}
            </div>
          ))}
        </div>
      )}

      {licences.length > 0 && (
        <div data-section="licences" style={{ marginBottom: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: `1px solid ${pc}`, paddingBottom: "4px", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <BadgeCheck size={15} strokeWidth={2.5} /> Licences &amp; Ratings
          </h2>
          {licenceItems(licences).map((cert) => (
            <div key={cert.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: "14px", fontWeight: "bold" }}>{cert.name}</span>
                <span style={{ fontSize: "12px", color: customization?.textColor ? tc : "#666" }}>{cert.date}</span>
              </div>
              <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#555" }}>{cert.issuer}{cert.credentialId ? ` • No. ${cert.credentialId}` : ""}</p>
              {cert.detail && <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#555" }}>{cert.detail}</p>}
            </div>
          ))}
        </div>
      )}
      {certifications.length > 0 && (
        <div data-section="certifications" style={{ marginBottom: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: `1px solid ${pc}`, paddingBottom: "4px", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Award size={15} strokeWidth={2.5} /> Certifications
          </h2>
          {certItems(certifications).map((cert) => (
            <div key={cert.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: "14px", fontWeight: "bold" }}>{cert.name}</span>
                <span style={{ fontSize: "12px", color: customization?.textColor ? tc : "#666" }}>{cert.date}</span>
              </div>
              <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#555" }}>{cert.issuer}{cert.credentialId ? ` • No. ${cert.credentialId}` : ""}</p>
              {cert.detail && <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#555" }}>{cert.detail}</p>}
            </div>
          ))}
        </div>
      )}
      {languages.length > 0 && (
        <div data-section="languages" style={{ marginBottom: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: `1px solid ${pc}`, paddingBottom: "4px", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Languages size={15} strokeWidth={2.5} /> Languages
          </h2>
          <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#555" }}>{languageLine(languages)}</p>
        </div>
      )}

      {custom.map((s) => (
        <div key={s.id} data-section={`custom:${s.id}`}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: `1px solid ${pc}`, paddingBottom: "4px", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <ListPlus size={15} strokeWidth={2.5} /> {s.title}
          </h2>
          <Bullets text={s.text} style={{ fontSize: "13px", lineHeight: "1.5", color: customization?.textColor ? tc : "#444", marginTop: "4px" }} />
        </div>
      ))}
      {references.length > 0 && (
        <div data-section="references">
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: `1px solid ${pc}`, paddingBottom: "4px", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Users size={15} strokeWidth={2.5} /> References
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            {references.map((ref) => (
              <div key={ref.id}>
                <p style={{ fontSize: "13px", fontWeight: "bold" }}>{ref.name}</p>
                <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#555" }}>{join([ref.title, ref.company], ", ")}</p>
                {ref.relationship && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#666", fontStyle: "italic" }}>{ref.relationship}</p>}
                {ref.email && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#666" }}>{ref.email}</p>}
                {ref.phone && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#666" }}>{ref.phone}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};