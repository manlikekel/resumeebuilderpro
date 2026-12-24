import { ResumeData, ResumeCustomization } from "@/types/resume";
import { Briefcase, GraduationCap, Wrench, FolderGit, Award, BadgeCheck, Languages, ListPlus, Users } from "lucide-react";
import { Bullets, certItems, dateRange, join, languageLine, licenceItems } from "./shared";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const BoldTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references, licences, languages, custom } = data;
  const pc = customization?.primaryColor || "#ff3e3e";
  const tc = customization?.textColor || "#111";
  const bg = customization?.backgroundColor || "#fff";
  const hf = customization?.headingFont || "'Resume Inter', sans-serif";
  const bf = customization?.bodyFont || "'Resume Arimo', sans-serif";

  return (
    <div style={{ fontFamily: hf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box" }}>
      <div style={{ backgroundColor: tc, padding: "40px 50px", color: bg }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          {personal.photo && <img src={personal.photo} alt="" style={{ width: "72px", height: "72px", borderRadius: "50%", objectFit: "cover", border: `3px solid ${pc}`, flexShrink: 0 }} />}
          <div>
            <h1 style={{ fontSize: "38px", fontWeight: "900", textTransform: "uppercase", letterSpacing: "2px", margin: "0", lineHeight: "1.1" }}>{personal.name || "YOUR NAME"}</h1>
            {personal.title && <p style={{ fontSize: "16px", color: pc, fontWeight: "400", fontFamily: bf, textTransform: "uppercase", letterSpacing: "3px", marginTop: "4px" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ display: "flex", gap: "20px", fontSize: "12px", color: `${bg}aa`, marginTop: "14px", fontFamily: bf, flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.website && <span>{personal.website}</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
        </div>
      </div>
      <div style={{ padding: "28px 50px", fontFamily: bf }}>
        {personal.summary && (
          <div data-section="summary" style={{ marginBottom: "24px", borderLeft: `4px solid ${pc}`, paddingLeft: "16px" }}>
            <Bullets text={personal.summary} style={{ fontSize: "13px", lineHeight: "1.7", color: customization?.textColor ? tc : "#444" }} />
          </div>
        )}
        {experience.length > 0 && (
          <div data-section="experience" style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "18px", fontWeight: "900", textTransform: "uppercase", color: tc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Briefcase size={18} strokeWidth={3} /> Experience
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <p style={{ fontSize: "14px", fontWeight: "700", color: tc }}>{exp.position}</p>
                  <span style={{ fontSize: "12px", color: pc, fontWeight: "600" }}>{dateRange(exp)}</span>
                </div>
                <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#666", fontWeight: "500", marginBottom: "4px" }}>{exp.company}</p>
                {exp.description && <Bullets text={exp.description} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555" }} />}
              </div>
            ))}
          </div>
        )}
        {skills.length > 0 && (
          <div data-section="skills" style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "18px", fontWeight: "900", textTransform: "uppercase", color: tc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Wrench size={18} strokeWidth={3} /> Skills
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {skills.map((s) => (
                <span key={s.id} style={{ backgroundColor: tc, color: bg, fontSize: "12px", padding: "4px 10px", fontWeight: "600", textTransform: "uppercase" }}>{s.name}</span>
              ))}
            </div>
          </div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          <div>
            {education.length > 0 && (
              <div data-section="education">
                <h2 style={{ fontFamily: hf, fontSize: "18px", fontWeight: "900", textTransform: "uppercase", color: tc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <GraduationCap size={18} strokeWidth={3} /> Education
                </h2>
                {education.map((edu) => (
                  <div key={edu.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "13px", fontWeight: "700", color: tc }}>{edu.school}</p>
                    <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#555" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}{edu.gpa ? ` • GPA ${edu.gpa}` : ""}</p>
                    <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#737373" }}>{dateRange(edu)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {projects.length > 0 && (
              <div data-section="projects">
                <h2 style={{ fontFamily: hf, fontSize: "18px", fontWeight: "900", textTransform: "uppercase", color: tc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <FolderGit size={18} strokeWidth={3} /> Projects
                </h2>
                {projects.map((p) => (
                  <div key={p.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "13px", fontWeight: "700", color: tc }}>{p.name}</p>
                    {p.description && <Bullets text={p.description} style={{ fontSize: "12px", color: customization?.textColor ? tc : "#555", lineHeight: "1.5" }} />}
                    {p.technologies && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#555", lineHeight: "1.5", fontStyle: "italic" }}>{p.technologies}</p>}
                    {p.url && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#555", lineHeight: "1.5" }}>{p.url}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        {licences.length > 0 && (
          <div data-section="licences" style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "18px", fontWeight: "900", textTransform: "uppercase", color: tc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
              <BadgeCheck size={18} strokeWidth={3} /> Licences &amp; Ratings
            </h2>
            {licenceItems(licences).map((cert) => (
              <div key={cert.id} style={{ marginBottom: "8px" }}>
                <p style={{ fontSize: "13px", fontWeight: "700", color: tc }}>{cert.name}</p>
                <p style={{ fontSize: "12px", color: pc, fontWeight: "600" }}>{join([cert.issuer, cert.date])}</p>
                {cert.credentialId && <p style={{ fontSize: "12px", color: pc, fontWeight: "600" }}>No. {cert.credentialId}</p>}
                {cert.detail && <p style={{ fontSize: "12px", color: pc, fontWeight: "600" }}>{cert.detail}</p>}
              </div>
            ))}
          </div>
        )}
        {certifications.length > 0 && (
          <div data-section="certifications" style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "18px", fontWeight: "900", textTransform: "uppercase", color: tc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Award size={18} strokeWidth={3} /> Certifications
            </h2>
            {certItems(certifications).map((cert) => (
              <div key={cert.id} style={{ marginBottom: "8px" }}>
                <p style={{ fontSize: "13px", fontWeight: "700", color: tc }}>{cert.name}</p>
                <p style={{ fontSize: "12px", color: pc, fontWeight: "600" }}>{join([cert.issuer, cert.date])}</p>
                {cert.credentialId && <p style={{ fontSize: "12px", color: pc, fontWeight: "600" }}>No. {cert.credentialId}</p>}
                {cert.detail && <p style={{ fontSize: "12px", color: pc, fontWeight: "600" }}>{cert.detail}</p>}
              </div>
            ))}
          </div>
        )}
        {languages.length > 0 && (
          <div data-section="languages" style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "18px", fontWeight: "900", textTransform: "uppercase", color: tc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Languages size={18} strokeWidth={3} /> Languages
            </h2>
            <p style={{ fontSize: "12px", color: pc, fontWeight: "600" }}>{languageLine(languages)}</p>
          </div>
        )}
        {custom.map((s) => (
          <div key={s.id} data-section={`custom:${s.id}`} style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "18px", fontWeight: "900", textTransform: "uppercase", color: tc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
              <ListPlus size={18} strokeWidth={3} /> {s.title}
            </h2>
            <Bullets text={s.text} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555" }} />
          </div>
        ))}
        {references.length > 0 && (
          <div data-section="references" style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "18px", fontWeight: "900", textTransform: "uppercase", color: tc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Users size={18} strokeWidth={3} /> References
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {references.map((ref) => (
                <div key={ref.id}>
                  <p style={{ fontSize: "13px", fontWeight: "700", color: tc }}>{ref.name}</p>
                  <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#666" }}>{join([ref.title, ref.company], ", ")}</p>
                  {ref.email && <p style={{ fontSize: "12px", color: pc }}>{ref.email}</p>}
                  {ref.relationship && <p style={{ fontSize: "12px", color: pc }}>{ref.relationship}</p>}
                  {ref.phone && <p style={{ fontSize: "12px", color: pc }}>{ref.phone}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};