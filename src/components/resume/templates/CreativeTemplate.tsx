import { ResumeData, ResumeCustomization } from "@/types/resume";
import { User, Briefcase, GraduationCap, Wrench, FolderGit, Award, BadgeCheck, Languages, ListPlus, Users } from "lucide-react";
import { Bullets, ContactIcon, certItems, dateRange, join, languageLine, licenceItems } from "./shared";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const CreativeTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references, licences, languages, custom } = data;
  const pc = customization?.primaryColor || "#667eea";
  const tc = customization?.textColor || "#1a1a1a";
  const bg = customization?.backgroundColor || "#ffffff";
  const hf = customization?.headingFont || "'Resume Arimo', sans-serif";
  const bf = customization?.bodyFont || "'Resume Arimo', sans-serif";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box" }}>
      <div style={{ background: customization?.primaryColor ? `linear-gradient(135deg, ${pc} 0%, ${pc}cc 100%)` : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", padding: "40px 56px", color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          {personal.photo && <img src={personal.photo} alt="" style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover", border: "3px solid rgba(255,255,255,0.5)", flexShrink: 0 }} />}
          <div>
            <h1 style={{ fontFamily: hf, fontSize: "36px", fontWeight: "800", margin: "0 0 6px 0", letterSpacing: "-0.5px" }}>{personal.name || "Your Name"}</h1>
            {personal.title && <p style={{ fontSize: "16px", opacity: 0.9, margin: "0 0 16px 0" }}>{personal.title}</p>}
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", fontSize: "13px", opacity: 0.85 }}>
              {personal.email && <span><ContactIcon kind="email" />{personal.email}</span>}
              {personal.phone && <span><ContactIcon kind="phone" />{personal.phone}</span>}
              {personal.location && <span><ContactIcon kind="location" />{personal.location}</span>}
              {personal.linkedin && <span><ContactIcon kind="linkedin" />{personal.linkedin}</span>}
              {personal.website && <span><ContactIcon kind="website" />{personal.website}</span>}
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: "36px 56px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>
        <div>
          {personal.summary && (
            <div data-section="summary" style={{ marginBottom: "28px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                <User size={15} strokeWidth={2.5} /> About
              </h2>
              <div style={{ width: "40px", height: "3px", backgroundColor: pc, marginBottom: "10px" }} />
              <Bullets text={personal.summary} style={{ fontSize: "13px", lineHeight: "1.8", color: customization?.textColor ? tc : "#444" }} />
            </div>
          )}
          {skills.length > 0 && (
            <div data-section="skills" style={{ marginBottom: "28px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                <Wrench size={15} strokeWidth={2.5} /> Skills
              </h2>
              <div style={{ width: "40px", height: "3px", backgroundColor: pc, marginBottom: "12px" }} />
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {skills.map((skill) => (
                  <span key={skill.id} style={{ backgroundColor: pc + "15", color: pc, fontSize: "12px", padding: "4px 10px", borderRadius: "20px", fontWeight: "500" }}>{skill.name}</span>
                ))}
              </div>
            </div>
          )}
          {education.length > 0 && (
            <div data-section="education">
              <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                <GraduationCap size={15} strokeWidth={2.5} /> Education
              </h2>
              <div style={{ width: "40px", height: "3px", backgroundColor: pc, marginBottom: "12px" }} />
              {education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: "12px" }}>
                  <p style={{ fontSize: "14px", fontWeight: "600" }}>{edu.school}</p>
                  <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#666" }}>{edu.degree}{edu.field ? ` • ${edu.field}` : ""}{edu.gpa ? ` • GPA ${edu.gpa}` : ""}</p>
                  <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#737373" }}>{dateRange(edu)}</p>
                </div>
              ))}
            </div>
          )}
          {licences.length > 0 && (
            <div data-section="licences" style={{ marginTop: "28px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                <BadgeCheck size={15} strokeWidth={2.5} /> Licences &amp; Ratings
              </h2>
              <div style={{ width: "40px", height: "3px", backgroundColor: pc, marginBottom: "12px" }} />
              {licenceItems(licences).map((cert) => (
                <div key={cert.id} style={{ marginBottom: "10px" }}>
                  <p style={{ fontSize: "13px", fontWeight: "600" }}>{cert.name}</p>
                  <p style={{ fontSize: "12px", color: pc }}>{join([cert.issuer, cert.date])}</p>
                  {cert.credentialId && <p style={{ fontSize: "12px", color: pc }}>No. {cert.credentialId}</p>}
                  {cert.detail && <p style={{ fontSize: "12px", color: pc }}>{cert.detail}</p>}
                </div>
              ))}
            </div>
          )}
          {certifications.length > 0 && (
            <div data-section="certifications" style={{ marginTop: "28px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                <Award size={15} strokeWidth={2.5} /> Certifications
              </h2>
              <div style={{ width: "40px", height: "3px", backgroundColor: pc, marginBottom: "12px" }} />
              {certItems(certifications).map((cert) => (
                <div key={cert.id} style={{ marginBottom: "10px" }}>
                  <p style={{ fontSize: "13px", fontWeight: "600" }}>{cert.name}</p>
                  <p style={{ fontSize: "12px", color: pc }}>{join([cert.issuer, cert.date])}</p>
                  {cert.credentialId && <p style={{ fontSize: "12px", color: pc }}>No. {cert.credentialId}</p>}
                  {cert.detail && <p style={{ fontSize: "12px", color: pc }}>{cert.detail}</p>}
                </div>
              ))}
            </div>
          )}
          {languages.length > 0 && (
            <div data-section="languages" style={{ marginTop: "28px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                <Languages size={15} strokeWidth={2.5} /> Languages
              </h2>
              <div style={{ width: "40px", height: "3px", backgroundColor: pc, marginBottom: "12px" }} />
              <p style={{ fontSize: "12px", color: pc }}>{languageLine(languages)}</p>
            </div>
          )}
        </div>
        <div>
          {experience.length > 0 && (
            <div data-section="experience" style={{ marginBottom: "28px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                <Briefcase size={15} strokeWidth={2.5} /> Experience
              </h2>
              <div style={{ width: "40px", height: "3px", backgroundColor: pc, marginBottom: "12px" }} />
              {experience.map((exp) => (
                <div key={exp.id} style={{ marginBottom: "16px", borderLeft: `2px solid ${pc}30`, paddingLeft: "12px" }}>
                  <p style={{ fontSize: "14px", fontWeight: "700" }}>{exp.position}</p>
                  <p style={{ fontSize: "13px", color: pc, fontWeight: "500" }}>{exp.company}</p>
                  <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#737373", marginBottom: "4px" }}>{dateRange(exp)}</p>
                  {exp.description && <Bullets text={exp.description} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555" }} />}
                </div>
              ))}
            </div>
          )}
          {projects.length > 0 && (
            <div data-section="projects">
              <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                <FolderGit size={15} strokeWidth={2.5} /> Projects
              </h2>
              <div style={{ width: "40px", height: "3px", backgroundColor: pc, marginBottom: "12px" }} />
              {projects.map((proj) => (
                <div key={proj.id} style={{ marginBottom: "12px", borderLeft: `2px solid ${pc}30`, paddingLeft: "12px" }}>
                  <p style={{ fontSize: "14px", fontWeight: "600" }}>{proj.name}</p>
                  {proj.description && <Bullets text={proj.description} style={{ fontSize: "13px", lineHeight: "1.5", color: customization?.textColor ? tc : "#555" }} />}
                  {proj.url && <p style={{ fontSize: "13px", lineHeight: "1.5", color: customization?.textColor ? tc : "#555" }}>{proj.url}</p>}
                  {proj.technologies && <p style={{ fontSize: "12px", color: pc, marginTop: "2px" }}>{proj.technologies}</p>}
                </div>
              ))}
            </div>
          )}
          {custom.map((s) => (
            <div key={s.id} data-section={`custom:${s.id}`} style={{ marginTop: "28px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                <ListPlus size={15} strokeWidth={2.5} /> {s.title}
              </h2>
              <div style={{ width: "40px", height: "3px", backgroundColor: pc, marginBottom: "12px" }} />
              <Bullets text={s.text} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555" }} />
            </div>
          ))}
          {references.length > 0 && (
            <div data-section="references" style={{ marginTop: "28px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                <Users size={15} strokeWidth={2.5} /> References
              </h2>
              <div style={{ width: "40px", height: "3px", backgroundColor: pc, marginBottom: "12px" }} />
              {references.map((ref) => (
                <div key={ref.id} style={{ marginBottom: "10px", borderLeft: `2px solid ${pc}30`, paddingLeft: "12px" }}>
                  <p style={{ fontSize: "13px", fontWeight: "600" }}>{ref.name}</p>
                  <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#666" }}>{join([ref.title, ref.company], ", ")}</p>
                  {ref.email && <p style={{ fontSize: "12px", color: pc }}>{ref.email}</p>}
                  {ref.relationship && <p style={{ fontSize: "12px", color: pc }}>{ref.relationship}</p>}
                  {ref.phone && <p style={{ fontSize: "12px", color: pc }}>{ref.phone}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};