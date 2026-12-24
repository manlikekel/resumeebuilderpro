import { ResumeData, ResumeCustomization } from "@/types/resume";
import { Briefcase, GraduationCap, Wrench, FolderGit, Award, BadgeCheck, Languages, ListPlus, Users } from "lucide-react";
import { Bullets, certItems, dateRange, join, languageLine, licenceItems } from "./shared";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const CompactTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references, licences, languages, custom } = data;
  const pc = customization?.primaryColor || "#333";
  const tc = customization?.textColor || "#333";
  const bg = customization?.backgroundColor || "#fff";
  const hf = customization?.headingFont || "'Resume Arimo', sans-serif";
  const bf = customization?.bodyFont || "'Resume Arimo', sans-serif";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box", padding: "30px 36px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px", paddingBottom: "10px", borderBottom: `2px solid ${pc}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {personal.photo && <img src={personal.photo} alt="" style={{ width: "48px", height: "48px", borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />}
          <div>
            <h1 style={{ fontFamily: hf, fontSize: "22px", fontWeight: "700", margin: "0", color: tc }}>{personal.name || "Your Name"}</h1>
            {personal.title && <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#666" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ textAlign: "right", fontSize: "12px", color: customization?.textColor ? tc : "#555", lineHeight: "1.6" }}>
          {personal.email && <div>{personal.email}</div>}
          {personal.phone && <div>{personal.phone}</div>}
          {personal.location && <div>{personal.location}</div>}
          {personal.website && <div>{personal.website}</div>}
          {personal.linkedin && <div>{personal.linkedin}</div>}
        </div>
      </div>

      {personal.summary && <div data-section="summary"><Bullets text={personal.summary} style={{ fontSize: "13px", lineHeight: "1.5", color: customization?.textColor ? tc : "#555", marginBottom: "10px" }} /></div>}

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "16px" }}>
        <div>
          {experience.length > 0 && (
            <div data-section="experience">
              <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: tc, borderBottom: `1px solid ${pc}40`, paddingBottom: "3px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                <Briefcase size={13} strokeWidth={2.5} /> Experience
              </h2>
              {experience.map((exp) => (
                <div key={exp.id} style={{ marginBottom: "10px" }}>
                  <p style={{ fontSize: "13px", fontWeight: "700", color: tc }}>{exp.position}</p>
                  <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#666" }}>{exp.company} | {dateRange(exp)}</p>
                  {exp.description && <Bullets text={exp.description} style={{ fontSize: "12px", lineHeight: "1.5", color: customization?.textColor ? tc : "#555", marginTop: "2px" }} />}
                </div>
              ))}
            </div>
          )}
          {projects.length > 0 && (
            <div data-section="projects" style={{ marginTop: "10px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: tc, borderBottom: `1px solid ${pc}40`, paddingBottom: "3px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                <FolderGit size={13} strokeWidth={2.5} /> Projects
              </h2>
              {projects.map((p) => (
                <div key={p.id} style={{ marginBottom: "8px" }}>
                  <p style={{ fontSize: "12px", fontWeight: "600", color: tc }}>{p.name}</p>
                  {p.description && <Bullets text={p.description} style={{ fontSize: "12px", color: customization?.textColor ? tc : "#555", lineHeight: "1.4" }} />}
                  {p.technologies && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#555", lineHeight: "1.4", fontStyle: "italic" }}>{p.technologies}</p>}
                  {p.url && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#555", lineHeight: "1.4" }}>{p.url}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          {education.length > 0 && (
            <div data-section="education">
              <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: tc, borderBottom: `1px solid ${pc}40`, paddingBottom: "3px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                <GraduationCap size={13} strokeWidth={2.5} /> Education
              </h2>
              {education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: "8px" }}>
                  <p style={{ fontSize: "12px", fontWeight: "600", color: tc }}>{edu.school}</p>
                  <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#555" }}>{edu.degree}{edu.field ? `, ${edu.field}` : ""}{edu.gpa ? ` • GPA ${edu.gpa}` : ""}</p>
                  <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#6b6b6b" }}>{dateRange(edu)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          {skills.length > 0 && (
            <div data-section="skills">
              <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: tc, borderBottom: `1px solid ${pc}40`, paddingBottom: "3px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                <Wrench size={13} strokeWidth={2.5} /> Skills
              </h2>
              {skills.map((s) => (
                <p key={s.id} style={{ fontSize: "12px", color: tc, marginBottom: "3px" }}>• {s.name}</p>
              ))}
            </div>
          )}
          {licences.length > 0 && (
            <div data-section="licences" style={{ marginTop: "10px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: tc, borderBottom: `1px solid ${pc}40`, paddingBottom: "3px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                <BadgeCheck size={13} strokeWidth={2.5} /> Licences &amp; Ratings
              </h2>
              {licenceItems(licences).map((cert) => (
                <div key={cert.id} style={{ marginBottom: "6px" }}>
                  <p style={{ fontSize: "12px", fontWeight: "600", color: tc }}>{cert.name}</p>
                  <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#666" }}>{join([cert.issuer, cert.date])}</p>
                  {cert.credentialId && <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#666" }}>No. {cert.credentialId}</p>}
                  {cert.detail && <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#666" }}>{cert.detail}</p>}
                </div>
              ))}
            </div>
          )}
          {certifications.length > 0 && (
            <div data-section="certifications" style={{ marginTop: "10px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: tc, borderBottom: `1px solid ${pc}40`, paddingBottom: "3px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                <Award size={13} strokeWidth={2.5} /> Certifications
              </h2>
              {certItems(certifications).map((cert) => (
                <div key={cert.id} style={{ marginBottom: "6px" }}>
                  <p style={{ fontSize: "12px", fontWeight: "600", color: tc }}>{cert.name}</p>
                  <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#666" }}>{join([cert.issuer, cert.date])}</p>
                  {cert.credentialId && <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#666" }}>No. {cert.credentialId}</p>}
                  {cert.detail && <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#666" }}>{cert.detail}</p>}
                </div>
              ))}
            </div>
          )}
          {languages.length > 0 && (
            <div data-section="languages" style={{ marginTop: "10px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: tc, borderBottom: `1px solid ${pc}40`, paddingBottom: "3px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                <Languages size={13} strokeWidth={2.5} /> Languages
              </h2>
              <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#666" }}>{languageLine(languages)}</p>
            </div>
          )}
        </div>
      </div>

      {custom.map((s) => (
        <div key={s.id} data-section={`custom:${s.id}`} style={{ marginTop: "10px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: tc, borderBottom: `1px solid ${pc}40`, paddingBottom: "3px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
            <ListPlus size={13} strokeWidth={2.5} /> {s.title}
          </h2>
          <Bullets text={s.text} style={{ fontSize: "12px", lineHeight: "1.5", color: customization?.textColor ? tc : "#555", marginTop: "2px" }} />
        </div>
      ))}
      {references.length > 0 && (
        <div data-section="references" style={{ marginTop: "10px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: tc, borderBottom: `1px solid ${pc}40`, paddingBottom: "3px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
            <Users size={13} strokeWidth={2.5} /> References
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px" }}>
            {references.map((ref) => (
              <div key={ref.id}>
                <p style={{ fontSize: "12px", fontWeight: "600" }}>{ref.name}</p>
                <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#555" }}>{join([ref.title, ref.company], ", ")}</p>
                {ref.email && <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#6b6b6b" }}>{ref.email}</p>}
                {ref.relationship && <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#6b6b6b" }}>{ref.relationship}</p>}
                {ref.phone && <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#6b6b6b" }}>{ref.phone}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};