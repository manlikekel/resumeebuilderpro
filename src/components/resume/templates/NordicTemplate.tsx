import { ResumeData, ResumeCustomization } from "@/types/resume";
import { Briefcase, GraduationCap, Wrench, FolderGit, Award, BadgeCheck, Languages, ListPlus, Users } from "lucide-react";
import { Bullets, certItems, dateRange, join, languageLine, licenceItems } from "./shared";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const NordicTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references, licences, languages, custom } = data;
  const pc = customization?.primaryColor || "#3498db";
  const tc = customization?.textColor || "#2c3e50";
  const bg = customization?.backgroundColor || "#f9fafb";
  const hf = customization?.headingFont || "'Resume Arimo', sans-serif";
  const bf = customization?.bodyFont || "'Resume Arimo', sans-serif";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box", padding: "50px 56px" }}>
      <div style={{ marginBottom: "30px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "12px" }}>
          {personal.photo && <img src={personal.photo} alt="" style={{ width: "60px", height: "60px", borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />}
          <div>
            <h1 style={{ fontFamily: hf, fontSize: "28px", fontWeight: "300", color: tc, margin: "0", letterSpacing: "1px" }}>{personal.name || "Your Name"}</h1>
            {personal.title && <p style={{ fontSize: "14px", color: customization?.textColor ? tc : "#5b686a", fontWeight: "300", letterSpacing: "1.5px", textTransform: "uppercase" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ width: "40px", height: "2px", backgroundColor: pc, marginBottom: "10px" }} />
        <div style={{ display: "flex", gap: "16px", fontSize: "12px", color: customization?.textColor ? tc : "#66757a", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.website && <span>{personal.website}</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
        </div>
      </div>

      {personal.summary && (
        <div data-section="summary" style={{ marginBottom: "28px" }}>
          <Bullets text={personal.summary} style={{ fontSize: "13px", lineHeight: "1.8", color: customization?.textColor ? tc : "#5b686a", fontWeight: "300" }} />
        </div>
      )}
      {experience.length > 0 && (
        <div data-section="experience" style={{ marginBottom: "28px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "14px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Briefcase size={13} strokeWidth={2.5} /> Experience
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: "18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <p style={{ fontSize: "14px", fontWeight: "500", color: tc }}>{exp.position}</p>
                <span style={{ fontSize: "12px", color: customization?.textColor ? tc : "#74808a" }}>{dateRange(exp)}</span>
              </div>
              <p style={{ fontSize: "13px", color: pc, fontWeight: "400", marginBottom: "6px" }}>{exp.company}</p>
              {exp.description && <Bullets text={exp.description} style={{ fontSize: "13px", lineHeight: "1.7", color: customization?.textColor ? tc : "#5b686a", fontWeight: "300" }} />}
            </div>
          ))}
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>
        <div>
          {education.length > 0 && (
            <div data-section="education" style={{ marginBottom: "24px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
                <GraduationCap size={13} strokeWidth={2.5} /> Education
              </h2>
              {education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: "12px" }}>
                  <p style={{ fontSize: "13px", fontWeight: "500", color: tc }}>{edu.school}</p>
                  <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#5b686a", fontWeight: "300" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}{edu.gpa ? ` • GPA ${edu.gpa}` : ""}</p>
                  <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#74808a" }}>{dateRange(edu)}</p>
                </div>
              ))}
            </div>
          )}
          {projects.length > 0 && (
            <div data-section="projects">
              <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
                <FolderGit size={13} strokeWidth={2.5} /> Projects
              </h2>
              {projects.map((p) => (
                <div key={p.id} style={{ marginBottom: "10px" }}>
                  <p style={{ fontSize: "13px", fontWeight: "500", color: tc }}>{p.name}</p>
                  {p.description && <Bullets text={p.description} style={{ fontSize: "12px", color: customization?.textColor ? tc : "#5b686a", fontWeight: "300", lineHeight: "1.5" }} />}
                  {p.technologies && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#5b686a", fontWeight: "300", lineHeight: "1.5", fontStyle: "italic" }}>{p.technologies}</p>}
                  {p.url && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#5b686a", fontWeight: "300", lineHeight: "1.5" }}>{p.url}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          {skills.length > 0 && (
            <div data-section="skills">
              <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
                <Wrench size={13} strokeWidth={2.5} /> Skills
              </h2>
              {skills.map((s) => (
                <div key={s.id} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                  <span style={{ fontSize: "12px", color: tc, fontWeight: "300", minWidth: "100px" }}>{s.name}</span>
                  <div style={{ flex: 1, display: "flex", gap: "3px" }}>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} style={{ width: "16px", height: "3px", borderRadius: "1px", backgroundColor: i <= s.level ? pc : `${pc}20` }} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        {licences.length > 0 && (
          <div data-section="licences" style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
              <BadgeCheck size={13} strokeWidth={2.5} /> Licences &amp; Ratings
            </h2>
            {licenceItems(licences).map((cert) => (
              <div key={cert.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "13px", fontWeight: "500", color: tc }}>{cert.name}</p>
                <p style={{ fontSize: "12px", color: pc, fontWeight: "300" }}>{join([cert.issuer, cert.date])}</p>
                {cert.credentialId && <p style={{ fontSize: "12px", color: pc, fontWeight: "300" }}>No. {cert.credentialId}</p>}
                {cert.detail && <p style={{ fontSize: "12px", color: pc, fontWeight: "300" }}>{cert.detail}</p>}
              </div>
            ))}
          </div>
        )}
        {certifications.length > 0 && (
          <div data-section="certifications" style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Award size={13} strokeWidth={2.5} /> Certifications
            </h2>
            {certItems(certifications).map((cert) => (
              <div key={cert.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "13px", fontWeight: "500", color: tc }}>{cert.name}</p>
                <p style={{ fontSize: "12px", color: pc, fontWeight: "300" }}>{join([cert.issuer, cert.date])}</p>
                {cert.credentialId && <p style={{ fontSize: "12px", color: pc, fontWeight: "300" }}>No. {cert.credentialId}</p>}
                {cert.detail && <p style={{ fontSize: "12px", color: pc, fontWeight: "300" }}>{cert.detail}</p>}
              </div>
            ))}
          </div>
        )}
        {languages.length > 0 && (
          <div data-section="languages" style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Languages size={13} strokeWidth={2.5} /> Languages
            </h2>
            <p style={{ fontSize: "12px", color: pc, fontWeight: "300" }}>{languageLine(languages)}</p>
          </div>
        )}
      </div>
      {custom.map((s) => (
        <div key={s.id} data-section={`custom:${s.id}`} style={{ marginTop: "28px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <ListPlus size={13} strokeWidth={2.5} /> {s.title}
          </h2>
          <Bullets text={s.text} style={{ fontSize: "13px", lineHeight: "1.7", color: customization?.textColor ? tc : "#5b686a", fontWeight: "300" }} />
        </div>
      ))}
      {references.length > 0 && (
        <div data-section="references" style={{ marginTop: "28px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "3px", color: pc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Users size={13} strokeWidth={2.5} /> References
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            {references.map((ref) => (
              <div key={ref.id}>
                <p style={{ fontSize: "13px", fontWeight: "500", color: tc }}>{ref.name}</p>
                <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#5b686a", fontWeight: "300" }}>{join([ref.title, ref.company], ", ")}</p>
                {ref.email && <p style={{ fontSize: "12px", color: pc, fontWeight: "300" }}>{ref.email}</p>}
                {ref.relationship && <p style={{ fontSize: "12px", color: pc, fontWeight: "300" }}>{ref.relationship}</p>}
                {ref.phone && <p style={{ fontSize: "12px", color: pc, fontWeight: "300" }}>{ref.phone}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};