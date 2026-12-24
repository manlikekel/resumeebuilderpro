import { ResumeData, ResumeCustomization } from "@/types/resume";
import { Briefcase, GraduationCap, Wrench, FolderGit, Award, BadgeCheck, Languages, ListPlus, Users } from "lucide-react";
import { Bullets, certItems, dateRange, join, languageLine, licenceItems } from "./shared";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const GradientTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references, licences, languages, custom } = data;
  const pc = customization?.primaryColor || "#667eea";
  const tc = customization?.textColor || "#333";
  const bg = customization?.backgroundColor || "#fff";
  const hf = customization?.headingFont || "'Resume Source Sans', sans-serif";
  const bf = customization?.bodyFont || "'Resume Source Sans', sans-serif";
  const gradient = customization?.primaryColor ? `linear-gradient(135deg, ${pc} 0%, ${pc}cc 100%)` : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box" }}>
      <div style={{ background: gradient, padding: "36px 50px", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          {personal.photo && <img src={personal.photo} alt="" style={{ width: "72px", height: "72px", borderRadius: "50%", objectFit: "cover", border: "3px solid rgba(255,255,255,0.4)", flexShrink: 0 }} />}
          <div>
            <h1 style={{ fontFamily: hf, fontSize: "30px", fontWeight: "700", margin: "0 0 4px" }}>{personal.name || "Your Name"}</h1>
            {personal.title && <p style={{ fontSize: "15px", opacity: 0.9, fontWeight: "300" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ display: "flex", gap: "18px", fontSize: "12px", opacity: 0.85, marginTop: "14px", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.website && <span>{personal.website}</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
        </div>
      </div>
      <div style={{ padding: "28px 50px" }}>
        {personal.summary && (
          <div data-section="summary" style={{ marginBottom: "22px" }}>
            <Bullets text={personal.summary} style={{ fontSize: "13px", lineHeight: "1.7", color: customization?.textColor ? tc : "#555" }} />
          </div>
        )}
        {experience.length > 0 && (
          <div data-section="experience" style={{ marginBottom: "22px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Briefcase size={14} strokeWidth={2.5} /> Experience
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "14px", position: "relative", paddingLeft: "16px" }}>
                <div style={{ position: "absolute", left: 0, top: "4px", width: "6px", height: "6px", borderRadius: "50%", background: gradient }} />
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p style={{ fontSize: "14px", fontWeight: "600", color: tc }}>{exp.position}</p>
                  <span style={{ fontSize: "12px", color: customization?.textColor ? tc : "#737373" }}>{dateRange(exp)}</span>
                </div>
                <p style={{ fontSize: "13px", color: pc, marginBottom: "4px" }}>{exp.company}</p>
                {exp.description && <Bullets text={exp.description} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555" }} />}
              </div>
            ))}
          </div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          <div>
            {education.length > 0 && (
              <div data-section="education" style={{ marginBottom: "18px" }}>
                <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <GraduationCap size={14} strokeWidth={2.5} /> Education
                </h2>
                {education.map((edu) => (
                  <div key={edu.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "13px", fontWeight: "600", color: tc }}>{edu.school}</p>
                    <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#555" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}{edu.gpa ? ` • GPA ${edu.gpa}` : ""}</p>
                    <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#737373" }}>{dateRange(edu)}</p>
                  </div>
                ))}
              </div>
            )}
            {projects.length > 0 && (
              <div data-section="projects">
                <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <FolderGit size={14} strokeWidth={2.5} /> Projects
                </h2>
                {projects.map((p) => (
                  <div key={p.id} style={{ marginBottom: "10px" }}>
                    <p style={{ fontSize: "13px", fontWeight: "600", color: tc }}>{p.name}</p>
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
                <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Wrench size={14} strokeWidth={2.5} /> Skills
                </h2>
                {skills.map((s) => (
                  <div key={s.id} style={{ marginBottom: "8px" }}>
                    <span style={{ fontSize: "12px", color: tc }}>{s.name}</span>
                    <div style={{ height: "4px", backgroundColor: "#eee", borderRadius: "2px", marginTop: "3px" }}>
                      <div style={{ height: "4px", borderRadius: "2px", background: gradient, width: `${s.level * 20}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
            {licences.length > 0 && (
              <div data-section="licences" style={{ marginTop: "18px" }}>
                <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <BadgeCheck size={14} strokeWidth={2.5} /> Licences &amp; Ratings
                </h2>
                {licenceItems(licences).map((cert) => (
                  <div key={cert.id} style={{ marginBottom: "8px" }}>
                    <p style={{ fontSize: "13px", fontWeight: "600", color: tc }}>{cert.name}</p>
                    <p style={{ fontSize: "12px", color: pc }}>{join([cert.issuer, cert.date])}</p>
                    {cert.credentialId && <p style={{ fontSize: "12px", color: pc }}>No. {cert.credentialId}</p>}
                    {cert.detail && <p style={{ fontSize: "12px", color: pc }}>{cert.detail}</p>}
                  </div>
                ))}
              </div>
            )}
            {certifications.length > 0 && (
              <div data-section="certifications" style={{ marginTop: "18px" }}>
                <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Award size={14} strokeWidth={2.5} /> Certifications
                </h2>
                {certItems(certifications).map((cert) => (
                  <div key={cert.id} style={{ marginBottom: "8px" }}>
                    <p style={{ fontSize: "13px", fontWeight: "600", color: tc }}>{cert.name}</p>
                    <p style={{ fontSize: "12px", color: pc }}>{join([cert.issuer, cert.date])}</p>
                    {cert.credentialId && <p style={{ fontSize: "12px", color: pc }}>No. {cert.credentialId}</p>}
                    {cert.detail && <p style={{ fontSize: "12px", color: pc }}>{cert.detail}</p>}
                  </div>
                ))}
              </div>
            )}
            {languages.length > 0 && (
              <div data-section="languages" style={{ marginTop: "18px" }}>
                <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Languages size={14} strokeWidth={2.5} /> Languages
                </h2>
                <p style={{ fontSize: "12px", color: pc }}>{languageLine(languages)}</p>
              </div>
            )}
          </div>
        </div>
        {custom.map((s) => (
          <div key={s.id} data-section={`custom:${s.id}`} style={{ marginTop: "22px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <ListPlus size={14} strokeWidth={2.5} /> {s.title}
            </h2>
            <Bullets text={s.text} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555" }} />
          </div>
        ))}
        {references.length > 0 && (
          <div data-section="references" style={{ marginTop: "22px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Users size={14} strokeWidth={2.5} /> References
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {references.map((ref) => (
                <div key={ref.id}>
                  <p style={{ fontSize: "13px", fontWeight: "600", color: tc }}>{ref.name}</p>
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