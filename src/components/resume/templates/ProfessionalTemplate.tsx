import { ResumeData, ResumeCustomization } from "@/types/resume";
import { User, Briefcase, GraduationCap, Wrench, FolderGit, Award, BadgeCheck, Languages, ListPlus, Users } from "lucide-react";
import { Bullets, ContactIcon, certItems, dateRange, join, languageLine, licenceItems } from "./shared";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const ProfessionalTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references, licences, languages, custom } = data;
  const pc = customization?.primaryColor || "#2563eb";
  const tc = customization?.textColor || "#2d2d2d";
  const bg = customization?.backgroundColor || "#fff";
  const hf = customization?.headingFont || "'Resume Source Sans', sans-serif";
  const bf = customization?.bodyFont || "'Resume Source Sans', sans-serif";
  const heading = customization?.primaryColor ? pc : "#1e3a5f";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box" }}>
      <div style={{ padding: "40px 50px 24px", borderBottom: `3px solid ${pc}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          {personal.photo && <img src={personal.photo} alt="" style={{ width: "70px", height: "70px", borderRadius: "50%", objectFit: "cover", border: `2px solid ${pc}`, flexShrink: 0 }} />}
          <div>
            <h1 style={{ fontFamily: hf, fontSize: "30px", fontWeight: "700", color: heading, margin: "0 0 4px" }}>{personal.name || "Your Name"}</h1>
            {personal.title && <p style={{ fontSize: "16px", color: pc, fontWeight: "500" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ display: "flex", gap: "20px", fontSize: "13px", color: customization?.textColor ? tc : "#555", marginTop: "12px", flexWrap: "wrap" }}>
          {personal.email && <span><ContactIcon kind="email" />{personal.email}</span>}
          {personal.phone && <span><ContactIcon kind="phone" />{personal.phone}</span>}
          {personal.location && <span><ContactIcon kind="location" />{personal.location}</span>}
          {personal.website && <span><ContactIcon kind="website" />{personal.website}</span>}
          {personal.linkedin && <span><ContactIcon kind="linkedin" />{personal.linkedin}</span>}
        </div>
      </div>
      <div style={{ padding: "24px 50px" }}>
        {personal.summary && (
          <div data-section="summary" style={{ marginBottom: "20px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", color: heading, borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
              <User size={15} strokeWidth={2.5} /> Professional Summary
            </h2>
            <Bullets text={personal.summary} style={{ fontSize: "13px", lineHeight: "1.7", color: customization?.textColor ? tc : "#444" }} />
          </div>
        )}
        {experience.length > 0 && (
          <div data-section="experience" style={{ marginBottom: "20px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", color: heading, borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Briefcase size={15} strokeWidth={2.5} /> Experience
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p style={{ fontSize: "14px", fontWeight: "700", color: heading }}>{exp.position}</p>
                  <span style={{ fontSize: "12px", color: "#6b6b6b" }}>{dateRange(exp)}</span>
                </div>
                <p style={{ fontSize: "13px", color: pc, fontWeight: "500", marginBottom: "4px" }}>{exp.company}</p>
                {exp.description && <Bullets text={exp.description} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555" }} />}
              </div>
            ))}
          </div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          <div>
            {education.length > 0 && (
              <div data-section="education" style={{ marginBottom: "20px" }}>
                <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", color: heading, borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <GraduationCap size={15} strokeWidth={2.5} /> Education
                </h2>
                {education.map((edu) => (
                  <div key={edu.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "13px", fontWeight: "600", color: heading }}>{edu.school}</p>
                    <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#555" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                    <p style={{ fontSize: "12px", color: "#6b6b6b" }}>{dateRange(edu)}{edu.gpa ? ` | GPA: ${edu.gpa}` : ""}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {skills.length > 0 && (
              <div data-section="skills" style={{ marginBottom: "20px" }}>
                <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", color: heading, borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Wrench size={15} strokeWidth={2.5} /> Skills
                </h2>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                  {skills.map((s) => (
                    <span key={s.id} style={{ backgroundColor: pc + "15", color: pc, fontSize: "12px", padding: "3px 8px", borderRadius: "3px" }}>{s.name}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        {projects.length > 0 && (
          <div data-section="projects">
            <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", color: heading, borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <FolderGit size={15} strokeWidth={2.5} /> Projects
            </h2>
            {projects.map((p) => (
              <div key={p.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "13px", fontWeight: "600", color: heading }}>{p.name}</p>
                {p.description && <Bullets text={p.description} style={{ fontSize: "13px", color: customization?.textColor ? tc : "#555", lineHeight: "1.5" }} />}
                {p.technologies && <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#555", lineHeight: "1.5", fontStyle: "italic" }}>{p.technologies}</p>}
                {p.url && <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#555", lineHeight: "1.5" }}>{p.url}</p>}
              </div>
            ))}
          </div>
        )}
        {licences.length > 0 && (
          <div data-section="licences" style={{ marginTop: "20px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", color: heading, borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <BadgeCheck size={15} strokeWidth={2.5} /> Licences &amp; Ratings
            </h2>
            {licenceItems(licences).map((cert) => (
              <div key={cert.id} style={{ marginBottom: "8px" }}>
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
            <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", color: heading, borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Award size={15} strokeWidth={2.5} /> Certifications
            </h2>
            {certItems(certifications).map((cert) => (
              <div key={cert.id} style={{ marginBottom: "8px" }}>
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
            <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", color: heading, borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Languages size={15} strokeWidth={2.5} /> Languages
            </h2>
            <p style={{ fontSize: "12px", color: pc }}>{languageLine(languages)}</p>
          </div>
        )}
        {custom.map((s) => (
          <div key={s.id} data-section={`custom:${s.id}`} style={{ marginTop: "20px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", color: heading, borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <ListPlus size={15} strokeWidth={2.5} /> {s.title}
            </h2>
            <Bullets text={s.text} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555" }} />
          </div>
        ))}
        {references.length > 0 && (
          <div data-section="references" style={{ marginTop: "20px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", color: heading, borderBottom: "1px solid #ddd", paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Users size={15} strokeWidth={2.5} /> References
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {references.map((ref) => (
                <div key={ref.id}>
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
    </div>
  );
};