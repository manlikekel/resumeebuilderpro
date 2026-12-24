import { ResumeData, ResumeCustomization } from "@/types/resume";
import { Briefcase, GraduationCap, Wrench, FolderGit, Award, BadgeCheck, Languages, ListPlus, Users } from "lucide-react";
import { Bullets, ContactIcon, certItems, dateRange, join, languageLine, licenceItems } from "./shared";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const InfographicTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references, licences, languages, custom } = data;
  const pc = customization?.primaryColor || "#e94560";
  const tc = customization?.textColor || "#333";
  const bg = customization?.backgroundColor || "#fff";
  const hf = customization?.headingFont || "'Resume Inter', sans-serif";
  const bf = customization?.bodyFont || "'Resume Inter', sans-serif";
  const sidebarBg = customization?.primaryColor ? `linear-gradient(180deg, ${pc} 0%, ${pc}dd 50%, ${pc}bb 100%)` : "linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box", display: "flex" }}>
      <div style={{ width: "260px", background: sidebarBg, color: "#fff", padding: "36px 24px", flexShrink: 0 }}>
        {personal.photo && <img src={personal.photo} alt="" style={{ width: "100px", height: "100px", borderRadius: "50%", objectFit: "cover", margin: "0 auto 14px", display: "block", border: `3px solid ${pc}` }} />}
        <h1 style={{ fontFamily: hf, fontSize: "18px", fontWeight: "700", textAlign: "center", margin: "0 0 2px" }}>{personal.name || "Your Name"}</h1>
        {personal.title && <p style={{ fontSize: "12px", textAlign: "center", color: pc, textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "20px" }}>{personal.title}</p>}
        <div style={{ fontSize: "12px", lineHeight: "2", color: "#a0aec0", marginBottom: "20px" }}>
          {personal.email && <p><ContactIcon kind="email" />{personal.email}</p>}
          {personal.phone && <p><ContactIcon kind="phone" />{personal.phone}</p>}
          {personal.location && <p><ContactIcon kind="location" />{personal.location}</p>}
          {personal.website && <p><ContactIcon kind="website" />{personal.website}</p>}
          {personal.linkedin && <p><ContactIcon kind="linkedin" />{personal.linkedin}</p>}
        </div>
        {skills.length > 0 && (
          <div data-section="skills" style={{ marginBottom: "20px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "12px", textTransform: "uppercase", letterSpacing: "2px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "4px" }}>
              <Wrench size={12} strokeWidth={2.5} /> Skills
            </h2>
            {skills.map((s) => (
              <div key={s.id} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                <div style={{ width: "28px", height: "28px", borderRadius: "50%", border: `2px solid ${pc}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "9px", fontWeight: "700", color: pc, flexShrink: 0 }}>{s.level * 20}%</div>
                <span style={{ fontSize: "12px", color: "#cbd5e0" }}>{s.name}</span>
              </div>
            ))}
          </div>
        )}
        {education.length > 0 && (
          <div data-section="education">
            <h2 style={{ fontFamily: hf, fontSize: "12px", textTransform: "uppercase", letterSpacing: "2px", color: pc, marginBottom: "10px", display: "flex", alignItems: "center", gap: "4px" }}>
              <GraduationCap size={12} strokeWidth={2.5} /> Education
            </h2>
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "12px", fontWeight: "600" }}>{edu.degree}{edu.field ? `, ${edu.field}` : ""}{edu.gpa ? ` • GPA ${edu.gpa}` : ""}</p>
                <p style={{ fontSize: "11px", color: "#a0aec0" }}>{edu.school}</p>
                <p style={{ fontSize: "11px", color: "#718096" }}>{dateRange(edu)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <div style={{ flex: 1, padding: "36px 30px" }}>
        {personal.summary && (
          <div data-section="summary" style={{ marginBottom: "24px", padding: "14px 16px", backgroundColor: `${bg}`, borderRadius: "8px", borderLeft: `4px solid ${pc}` }}>
            <Bullets text={personal.summary} style={{ fontSize: "13px", lineHeight: "1.7", color: customization?.textColor ? tc : "#555" }} />
          </div>
        )}
        {experience.length > 0 && (
          <div data-section="experience" style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: tc, marginBottom: "14px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Briefcase size={14} strokeWidth={2.5} /> Experience
            </h2>
            {experience.map((exp, i) => (
              <div key={exp.id} style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                  <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: pc }} />
                  {i < experience.length - 1 && <div style={{ width: "2px", flex: 1, backgroundColor: "#e2e8f0" }} />}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <p style={{ fontSize: "14px", fontWeight: "600", color: tc }}>{exp.position}</p>
                    <span style={{ fontSize: "12px", color: pc, fontWeight: "600" }}>{dateRange(exp)}</span>
                  </div>
                  <p style={{ fontSize: "12px", color: customization?.primaryColor ? pc : "#0f3460", marginBottom: "4px" }}>{exp.company}</p>
                  {exp.description && <Bullets text={exp.description} style={{ fontSize: "12px", lineHeight: "1.6", color: customization?.textColor ? tc : "#666" }} />}
                </div>
              </div>
            ))}
          </div>
        )}
        {projects.length > 0 && (
          <div data-section="projects">
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: tc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
              <FolderGit size={14} strokeWidth={2.5} /> Projects
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              {projects.map((p) => (
                <div key={p.id} style={{ padding: "10px", border: "1px solid #e2e8f0", borderRadius: "6px" }}>
                  <p style={{ fontSize: "13px", fontWeight: "600", color: tc }}>{p.name}</p>
                  {p.description && <Bullets text={p.description} style={{ fontSize: "12px", color: customization?.textColor ? tc : "#666", lineHeight: "1.5", marginTop: "2px" }} />}
                  {p.url && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#666", lineHeight: "1.5", marginTop: "2px" }}>{p.url}</p>}
                  {p.technologies && <p style={{ fontSize: "11px", color: pc, marginTop: "4px" }}>{p.technologies}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
        {licences.length > 0 && (
          <div data-section="licences" style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: tc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
              <BadgeCheck size={14} strokeWidth={2.5} /> Licences &amp; Ratings
            </h2>
            {licenceItems(licences).map((cert) => (
              <div key={cert.id} style={{ display: "flex", gap: "10px", marginBottom: "10px", alignItems: "center" }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "2px", backgroundColor: pc, flexShrink: 0 }} />
                <div>
                  <p style={{ fontSize: "13px", fontWeight: "600", color: tc }}>{cert.name}</p>
                  <p style={{ fontSize: "12px", color: pc }}>{join([cert.issuer, cert.date])}</p>
                  {cert.credentialId && <p style={{ fontSize: "12px", color: pc }}>No. {cert.credentialId}</p>}
                  {cert.detail && <p style={{ fontSize: "12px", color: pc }}>{cert.detail}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
        {certifications.length > 0 && (
          <div data-section="certifications" style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: tc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Award size={14} strokeWidth={2.5} /> Certifications
            </h2>
            {certItems(certifications).map((cert) => (
              <div key={cert.id} style={{ display: "flex", gap: "10px", marginBottom: "10px", alignItems: "center" }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "2px", backgroundColor: pc, flexShrink: 0 }} />
                <div>
                  <p style={{ fontSize: "13px", fontWeight: "600", color: tc }}>{cert.name}</p>
                  <p style={{ fontSize: "12px", color: pc }}>{join([cert.issuer, cert.date])}</p>
                  {cert.credentialId && <p style={{ fontSize: "12px", color: pc }}>No. {cert.credentialId}</p>}
                  {cert.detail && <p style={{ fontSize: "12px", color: pc }}>{cert.detail}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
        {languages.length > 0 && (
          <div data-section="languages" style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: tc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Languages size={14} strokeWidth={2.5} /> Languages
            </h2>
            <p style={{ fontSize: "12px", color: pc }}>{languageLine(languages)}</p>
          </div>
        )}
        {custom.map((s) => (
          <div key={s.id} data-section={`custom:${s.id}`} style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: tc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
              <ListPlus size={14} strokeWidth={2.5} /> {s.title}
            </h2>
            <Bullets text={s.text} style={{ fontSize: "12px", lineHeight: "1.6", color: customization?.textColor ? tc : "#666" }} />
          </div>
        ))}
        {references.length > 0 && (
          <div data-section="references" style={{ marginTop: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", color: tc, marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Users size={14} strokeWidth={2.5} /> References
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              {references.map((ref) => (
                <div key={ref.id} style={{ padding: "8px", border: "1px solid #e2e8f0", borderRadius: "6px" }}>
                  <p style={{ fontSize: "13px", fontWeight: "600", color: tc }}>{ref.name}</p>
                  <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#666" }}>{join([ref.title, ref.company], ", ")}</p>
                  {ref.email && <p style={{ fontSize: "11px", color: pc }}>{ref.email}</p>}
                  {ref.relationship && <p style={{ fontSize: "11px", color: pc }}>{ref.relationship}</p>}
                  {ref.phone && <p style={{ fontSize: "11px", color: pc }}>{ref.phone}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};