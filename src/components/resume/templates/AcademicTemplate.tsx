import { ResumeData, ResumeCustomization } from "@/types/resume";
import { User, Briefcase, GraduationCap, Wrench, FolderGit, Award, BadgeCheck, Languages, ListPlus, Users } from "lucide-react";
import { Bullets, certItems, dateRange, join, languageLine, licenceItems } from "./shared";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const AcademicTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references, licences, languages, custom } = data;
  const tc = customization?.textColor || "#222";
  const bg = customization?.backgroundColor || "#fff";
  const hf = customization?.headingFont || "'Resume Tinos', serif";
  const bf = customization?.bodyFont || "'Resume Tinos', serif";
  const borderColor = customization?.primaryColor || "#222";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box", padding: "50px 60px" }}>
      <div style={{ textAlign: "center", marginBottom: "16px" }}>
        {personal.photo && <img src={personal.photo} alt="" style={{ width: "72px", height: "72px", borderRadius: "50%", objectFit: "cover", margin: "0 auto 10px", display: "block" }} />}
        <h1 style={{ fontFamily: hf, fontSize: "26px", fontWeight: "700", margin: "0 0 2px" }}>{personal.name || "Your Name"}</h1>
        {personal.title && <p style={{ fontSize: "15px", color: customization?.textColor ? tc : "#555", fontStyle: "italic" }}>{personal.title}</p>}
        <div style={{ display: "flex", justifyContent: "center", gap: "14px", fontSize: "12px", color: customization?.textColor ? tc : "#666", marginTop: "8px", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>• {personal.phone}</span>}
          {personal.location && <span>• {personal.location}</span>}
          {personal.website && <span>• {personal.website}</span>}
          {personal.linkedin && <span>• {personal.linkedin}</span>}
        </div>
      </div>
      <div style={{ height: "2px", backgroundColor: borderColor, marginBottom: "16px" }} />

      {personal.summary && (
        <div data-section="summary" style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", marginBottom: "6px", display: "flex", alignItems: "center", gap: "6px" }}>
            <User size={15} strokeWidth={2.5} /> Profile
          </h2>
          <Bullets text={personal.summary} style={{ fontSize: "13px", lineHeight: "1.7", color: customization?.textColor ? tc : "#444" }} />
        </div>
      )}
      {education.length > 0 && (
        <div data-section="education" style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <GraduationCap size={15} strokeWidth={2.5} /> Education
          </h2>
          <div style={{ height: "1px", backgroundColor: `${borderColor}60`, marginBottom: "8px" }} />
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: "10px", display: "flex", justifyContent: "space-between" }}>
              <div>
                <p style={{ fontSize: "14px", fontWeight: "700" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                <p style={{ fontSize: "13px", fontStyle: "italic", color: customization?.textColor ? tc : "#555" }}>{edu.school}</p>
                {edu.gpa && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#666" }}>GPA: {edu.gpa}</p>}
              </div>
              <span style={{ fontSize: "12px", color: customization?.textColor ? tc : "#6b6b6b" }}>{dateRange(edu)}</span>
            </div>
          ))}
        </div>
      )}
      {experience.length > 0 && (
        <div data-section="experience" style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Briefcase size={15} strokeWidth={2.5} /> Professional Experience
          </h2>
          <div style={{ height: "1px", backgroundColor: `${borderColor}60`, marginBottom: "8px" }} />
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <p style={{ fontSize: "14px", fontWeight: "700" }}>{exp.position}</p>
                  <p style={{ fontSize: "13px", fontStyle: "italic", color: customization?.textColor ? tc : "#555" }}>{exp.company}</p>
                </div>
                <span style={{ fontSize: "12px", color: customization?.textColor ? tc : "#6b6b6b" }}>{dateRange(exp)}</span>
              </div>
              {exp.description && <Bullets text={exp.description} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#444", marginTop: "4px" }} />}
            </div>
          ))}
        </div>
      )}
      {projects.length > 0 && (
        <div data-section="projects" style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <FolderGit size={15} strokeWidth={2.5} /> Publications & Projects
          </h2>
          <div style={{ height: "1px", backgroundColor: `${borderColor}60`, marginBottom: "8px" }} />
          {projects.map((p) => (
            <div key={p.id} style={{ marginBottom: "8px" }}>
              <p style={{ fontSize: "13px" }}><strong>{p.name}</strong>{p.description ? ` — ${p.description}` : ""}</p>
              {p.technologies && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#555" }}>{p.technologies}</p>}
              {p.url && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#555", fontStyle: "italic" }}>{p.url}</p>}
            </div>
          ))}
        </div>
      )}
      {skills.length > 0 && (
        <div data-section="skills" style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Wrench size={15} strokeWidth={2.5} /> Technical Skills
          </h2>
          <div style={{ height: "1px", backgroundColor: `${borderColor}60`, marginBottom: "8px" }} />
          <p style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#444" }}>{skills.map((s) => s.name).join(" • ")}</p>
        </div>
      )}
      {licences.length > 0 && (
        <div data-section="licences" style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <BadgeCheck size={15} strokeWidth={2.5} /> Licences &amp; Ratings
          </h2>
          <div style={{ height: "1px", backgroundColor: `${borderColor}60`, marginBottom: "8px" }} />
          {licenceItems(licences).map((cert) => (
            <div key={cert.id} style={{ marginBottom: "8px", display: "flex", justifyContent: "space-between" }}>
              <div>
                <p style={{ fontSize: "14px", fontWeight: "700" }}>{cert.name}</p>
                <p style={{ fontSize: "13px", fontStyle: "italic", color: customization?.textColor ? tc : "#555" }}>{cert.issuer}</p>
                {cert.credentialId && <p style={{ fontSize: "13px", fontStyle: "italic", color: customization?.textColor ? tc : "#555" }}>No. {cert.credentialId}</p>}
                {cert.detail && <p style={{ fontSize: "13px", fontStyle: "italic", color: customization?.textColor ? tc : "#555" }}>{cert.detail}</p>}
              </div>
              <span style={{ fontSize: "12px", color: customization?.textColor ? tc : "#6b6b6b" }}>{cert.date}</span>
            </div>
          ))}
        </div>
      )}
      {certifications.length > 0 && (
        <div data-section="certifications" style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Award size={15} strokeWidth={2.5} /> Certifications
          </h2>
          <div style={{ height: "1px", backgroundColor: `${borderColor}60`, marginBottom: "8px" }} />
          {certItems(certifications).map((cert) => (
            <div key={cert.id} style={{ marginBottom: "8px", display: "flex", justifyContent: "space-between" }}>
              <div>
                <p style={{ fontSize: "14px", fontWeight: "700" }}>{cert.name}</p>
                <p style={{ fontSize: "13px", fontStyle: "italic", color: customization?.textColor ? tc : "#555" }}>{cert.issuer}</p>
                {cert.credentialId && <p style={{ fontSize: "13px", fontStyle: "italic", color: customization?.textColor ? tc : "#555" }}>No. {cert.credentialId}</p>}
                {cert.detail && <p style={{ fontSize: "13px", fontStyle: "italic", color: customization?.textColor ? tc : "#555" }}>{cert.detail}</p>}
              </div>
              <span style={{ fontSize: "12px", color: customization?.textColor ? tc : "#6b6b6b" }}>{cert.date}</span>
            </div>
          ))}
        </div>
      )}
      {languages.length > 0 && (
        <div data-section="languages" style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Languages size={15} strokeWidth={2.5} /> Languages
          </h2>
          <div style={{ height: "1px", backgroundColor: `${borderColor}60`, marginBottom: "8px" }} />
          <p style={{ fontSize: "13px", fontStyle: "italic", color: customization?.textColor ? tc : "#555" }}>{languageLine(languages)}</p>
        </div>
      )}
      {custom.map((s) => (
        <div key={s.id} data-section={`custom:${s.id}`}>
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <ListPlus size={15} strokeWidth={2.5} /> {s.title}
          </h2>
          <div style={{ height: "1px", backgroundColor: `${borderColor}60`, marginBottom: "8px" }} />
          <Bullets text={s.text} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#444", marginTop: "4px" }} />
        </div>
      ))}
      {references.length > 0 && (
        <div data-section="references">
          <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", textTransform: "uppercase", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Users size={15} strokeWidth={2.5} /> References
          </h2>
          <div style={{ height: "1px", backgroundColor: `${borderColor}60`, marginBottom: "8px" }} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            {references.map((ref) => (
              <div key={ref.id}>
                <p style={{ fontSize: "13px", fontWeight: "700" }}>{ref.name}</p>
                <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#555" }}>{join([ref.title, ref.company], ", ")}</p>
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