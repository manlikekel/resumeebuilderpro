import { ResumeData, ResumeCustomization } from "@/types/resume";
import { Briefcase, GraduationCap, Wrench, FolderGit, Award, BadgeCheck, Languages, ListPlus, Users } from "lucide-react";
import { Bullets, certItems, dateRange, join, languageLine, licenceItems } from "./shared";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const ElegantTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references, licences, languages, custom } = data;
  const pc = customization?.primaryColor || "#8b6f47";
  const tc = customization?.textColor || "#333";
  const bg = customization?.backgroundColor || "#fff";
  const hf = customization?.headingFont || "'Resume EB Garamond', serif";
  const bf = customization?.bodyFont || "'Resume EB Garamond', serif";
  const heading = customization?.primaryColor ? pc : "#2c1810";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box", padding: "50px 60px" }}>
      <div style={{ textAlign: "center", marginBottom: "24px" }}>
        {personal.photo && <img src={personal.photo} alt="" style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover", margin: "0 auto 12px", display: "block", border: `2px solid ${pc}` }} />}
        <h1 style={{ fontFamily: hf, fontSize: "34px", fontWeight: "400", color: heading, letterSpacing: "3px", textTransform: "uppercase", margin: "0 0 4px" }}>{personal.name || "Your Name"}</h1>
        {personal.title && <p style={{ fontSize: "15px", color: pc, letterSpacing: "2px", textTransform: "uppercase", fontWeight: "400" }}>{personal.title}</p>}
        <div style={{ width: "60px", height: "1px", backgroundColor: pc, margin: "14px auto" }} />
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", fontSize: "13px", color: customization?.textColor ? tc : "#666", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.website && <span>{personal.website}</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
        </div>
      </div>

      {personal.summary && (
        <div data-section="summary" style={{ marginBottom: "24px", textAlign: "center" }}>
          <Bullets text={personal.summary} style={{ fontSize: "13px", lineHeight: "1.8", color: customization?.textColor ? tc : "#555", fontStyle: "italic", maxWidth: "560px", margin: "0 auto" }} />
        </div>
      )}

      {experience.length > 0 && (
        <div data-section="experience" style={{ marginBottom: "24px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "14px", textTransform: "uppercase", letterSpacing: "3px", color: pc, textAlign: "center", marginBottom: "14px", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
            <Briefcase size={14} strokeWidth={2.5} /> Experience
          </h2>
          <div style={{ height: "1px", backgroundColor: `${pc}40`, marginBottom: "14px" }} />
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <p style={{ fontSize: "14px", fontWeight: "600", color: heading }}>{exp.position}</p>
                <span style={{ fontSize: "12px", color: customization?.textColor ? tc : "#737373", fontStyle: "italic" }}>{dateRange(exp)}</span>
              </div>
              <p style={{ fontSize: "13px", color: pc, marginBottom: "4px" }}>{exp.company}</p>
              {exp.description && <Bullets text={exp.description} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555" }} />}
            </div>
          ))}
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" }}>
        <div>
          {education.length > 0 && (
            <div data-section="education" style={{ marginBottom: "20px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "14px", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                <GraduationCap size={14} strokeWidth={2.5} /> Education
              </h2>
              <div style={{ height: "1px", backgroundColor: `${pc}40`, marginBottom: "10px" }} />
              {education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: "10px" }}>
                  <p style={{ fontSize: "13px", fontWeight: "600", color: heading }}>{edu.school}</p>
                  <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#555" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}{edu.gpa ? ` • GPA ${edu.gpa}` : ""}</p>
                  <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#737373" }}>{dateRange(edu)}</p>
                </div>
              ))}
            </div>
          )}
          {projects.length > 0 && (
            <div data-section="projects">
              <h2 style={{ fontFamily: hf, fontSize: "14px", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                <FolderGit size={14} strokeWidth={2.5} /> Projects
              </h2>
              <div style={{ height: "1px", backgroundColor: `${pc}40`, marginBottom: "10px" }} />
              {projects.map((p) => (
                <div key={p.id} style={{ marginBottom: "10px" }}>
                  <p style={{ fontSize: "13px", fontWeight: "600", color: heading }}>{p.name}</p>
                  {p.description && <Bullets text={p.description} style={{ fontSize: "12px", color: customization?.textColor ? tc : "#555", lineHeight: "1.5" }} />}
                  {p.technologies && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#555", lineHeight: "1.5", fontStyle: "italic" }}>{p.technologies}</p>}
                  {p.url && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#555", lineHeight: "1.5" }}>{p.url}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          {skills.length > 0 && (
            <div data-section="skills">
              <h2 style={{ fontFamily: hf, fontSize: "14px", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                <Wrench size={14} strokeWidth={2.5} /> Skills
              </h2>
              <div style={{ height: "1px", backgroundColor: `${pc}40`, marginBottom: "10px" }} />
              {skills.map((s) => (
                <div key={s.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span style={{ fontSize: "13px", color: tc }}>{s.name}</span>
                  <span style={{ fontSize: "12px", color: pc }}>{"●".repeat(s.level)}{"○".repeat(5 - s.level)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {licences.length > 0 && (
        <div data-section="licences" style={{ marginTop: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "14px", textTransform: "uppercase", letterSpacing: "3px", color: pc, textAlign: "center", marginBottom: "10px", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
            <BadgeCheck size={14} strokeWidth={2.5} /> Licences &amp; Ratings
          </h2>
          <div style={{ height: "1px", backgroundColor: `${pc}40`, marginBottom: "10px" }} />
          {licenceItems(licences).map((cert) => (
            <div key={cert.id} style={{ marginBottom: "8px", textAlign: "center" }}>
              <p style={{ fontSize: "13px", fontWeight: "600", color: heading }}>{cert.name}</p>
              <p style={{ fontSize: "12px", color: pc }}>{join([cert.issuer, cert.date])}</p>
              {cert.credentialId && <p style={{ fontSize: "12px", color: pc }}>No. {cert.credentialId}</p>}
              {cert.detail && <p style={{ fontSize: "12px", color: pc }}>{cert.detail}</p>}
            </div>
          ))}
        </div>
      )}
      {certifications.length > 0 && (
        <div data-section="certifications" style={{ marginTop: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "14px", textTransform: "uppercase", letterSpacing: "3px", color: pc, textAlign: "center", marginBottom: "10px", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
            <Award size={14} strokeWidth={2.5} /> Certifications
          </h2>
          <div style={{ height: "1px", backgroundColor: `${pc}40`, marginBottom: "10px" }} />
          {certItems(certifications).map((cert) => (
            <div key={cert.id} style={{ marginBottom: "8px", textAlign: "center" }}>
              <p style={{ fontSize: "13px", fontWeight: "600", color: heading }}>{cert.name}</p>
              <p style={{ fontSize: "12px", color: pc }}>{join([cert.issuer, cert.date])}</p>
              {cert.credentialId && <p style={{ fontSize: "12px", color: pc }}>No. {cert.credentialId}</p>}
              {cert.detail && <p style={{ fontSize: "12px", color: pc }}>{cert.detail}</p>}
            </div>
          ))}
        </div>
      )}
      {languages.length > 0 && (
        <div data-section="languages" style={{ marginTop: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "14px", textTransform: "uppercase", letterSpacing: "3px", color: pc, textAlign: "center", marginBottom: "10px", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
            <Languages size={14} strokeWidth={2.5} /> Languages
          </h2>
          <div style={{ height: "1px", backgroundColor: `${pc}40`, marginBottom: "10px" }} />
          <p style={{ fontSize: "12px", color: pc, textAlign: "center" }}>{languageLine(languages)}</p>
        </div>
      )}

      {custom.map((s) => (
        <div key={s.id} data-section={`custom:${s.id}`} style={{ marginTop: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "14px", textTransform: "uppercase", letterSpacing: "3px", color: pc, textAlign: "center", marginBottom: "10px", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
            <ListPlus size={14} strokeWidth={2.5} /> {s.title}
          </h2>
          <div style={{ height: "1px", backgroundColor: `${pc}40`, marginBottom: "10px" }} />
          <Bullets text={s.text} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555" }} />
        </div>
      ))}
      {references.length > 0 && (
        <div data-section="references" style={{ marginTop: "20px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "14px", textTransform: "uppercase", letterSpacing: "3px", color: pc, textAlign: "center", marginBottom: "10px", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
            <Users size={14} strokeWidth={2.5} /> References
          </h2>
          <div style={{ height: "1px", backgroundColor: `${pc}40`, marginBottom: "10px" }} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            {references.map((ref) => (
              <div key={ref.id} style={{ textAlign: "center" }}>
                <p style={{ fontSize: "13px", fontWeight: "600", color: heading }}>{ref.name}</p>
                <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#555" }}>{join([ref.title, ref.company], ", ")}</p>
                {ref.email && <p style={{ fontSize: "12px", color: pc }}>{ref.email}</p>}
                {ref.relationship && <p style={{ fontSize: "12px", color: pc }}>{ref.relationship}</p>}
                {ref.phone && <p style={{ fontSize: "12px", color: pc }}>{ref.phone}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};