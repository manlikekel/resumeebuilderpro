import { ResumeData, ResumeCustomization } from "@/types/resume";
import { User, Briefcase, GraduationCap, Wrench, FolderGit, Award, BadgeCheck, Languages, ListPlus, Users } from "lucide-react";
import { Bullets, certItems, dateRange, join, languageLine, licenceItems } from "./shared";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const ModernTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references, licences, languages, custom } = data;
  const pc = customization?.primaryColor || "#5b9bd5";
  const tc = customization?.textColor || "#1a1a1a";
  const bg = customization?.backgroundColor || "#ffffff";
  const hf = customization?.headingFont || "'Resume Inter', sans-serif";
  const bf = customization?.bodyFont || "'Resume Inter', sans-serif";
  const sidebarBg = customization?.primaryColor ? customization.primaryColor + "ee" : "#1a2744";
  const sidebarAccent = customization?.primaryColor || "#93b4e8";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", display: "flex", boxSizing: "border-box" }}>
      <div style={{ width: "280px", minWidth: "280px", backgroundColor: sidebarBg, color: "#e8eaf6", padding: "40px 28px" }}>
        <div style={{ marginBottom: "32px" }}>
          {personal.photo && <img src={personal.photo} alt="" style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover", marginBottom: "14px", border: `3px solid ${pc}` }} />}
          <h1 style={{ fontFamily: hf, fontSize: "22px", fontWeight: "700", color: "#ffffff", lineHeight: "1.2", marginBottom: "6px" }}>{personal.name || "Your Name"}</h1>
          {personal.title && <p style={{ fontSize: "13px", color: sidebarAccent, fontWeight: "400", textTransform: "uppercase", letterSpacing: "0.5px" }}>{personal.title}</p>}
        </div>
        <div style={{ marginBottom: "28px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "12px", textTransform: "uppercase", letterSpacing: "2px", color: sidebarAccent, marginBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "6px" }}>Contact</h2>
          {[{ label: "Email", val: personal.email }, { label: "Phone", val: personal.phone }, { label: "Location", val: personal.location }, { label: "Website", val: personal.website }, { label: "LinkedIn", val: personal.linkedin }].filter(i => i.val).map(item => (
            <div key={item.label} style={{ marginBottom: "8px" }}>
              <p style={{ fontSize: "11px", textTransform: "uppercase", color: sidebarAccent, marginBottom: "1px" }}>{item.label}</p>
              <p style={{ fontSize: "13px", color: "#e0e7ff", wordBreak: "break-all" }}>{item.val}</p>
            </div>
          ))}
        </div>
        {skills.length > 0 && (
          <div data-section="skills">
            <h2 style={{ fontFamily: hf, fontSize: "12px", textTransform: "uppercase", letterSpacing: "2px", color: sidebarAccent, marginBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "6px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Wrench size={12} strokeWidth={2.5} /> Skills
            </h2>
            {skills.map((skill) => (
              <div key={skill.id} style={{ marginBottom: "10px" }}>
                <span style={{ fontSize: "13px", color: "#e0e7ff" }}>{skill.name}</span>
                <div style={{ backgroundColor: "rgba(255,255,255,0.15)", height: "4px", borderRadius: "2px", marginTop: "4px" }}>
                  <div style={{ backgroundColor: pc, height: "4px", borderRadius: "2px", width: `${(skill.level / 5) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ flex: 1, padding: "40px 36px" }}>
        {personal.summary && (
          <div data-section="summary" style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", color: sidebarBg, textTransform: "uppercase", letterSpacing: "1px", borderLeft: `3px solid ${sidebarBg}`, paddingLeft: "10px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
              <User size={15} strokeWidth={2.5} /> Profile
            </h2>
            <Bullets text={personal.summary} style={{ fontSize: "13px", lineHeight: "1.7", color: customization?.textColor ? tc : "#555" }} />
          </div>
        )}

        {experience.length > 0 && (
          <div data-section="experience" style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", color: sidebarBg, textTransform: "uppercase", letterSpacing: "1px", borderLeft: `3px solid ${sidebarBg}`, paddingLeft: "10px", marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Briefcase size={15} strokeWidth={2.5} /> Experience
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <p style={{ fontSize: "14px", fontWeight: "600", color: sidebarBg }}>{exp.position}</p>
                    <p style={{ fontSize: "13px", color: pc, fontWeight: "500" }}>{exp.company}</p>
                  </div>
                  <span style={{ fontSize: "12px", color: "#737373", whiteSpace: "nowrap", marginLeft: "8px" }}>{dateRange(exp)}</span>
                </div>
                {exp.description && <Bullets text={exp.description} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555", marginTop: "6px" }} />}
              </div>
            ))}
          </div>
        )}

        {education.length > 0 && (
          <div data-section="education" style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", color: sidebarBg, textTransform: "uppercase", letterSpacing: "1px", borderLeft: `3px solid ${sidebarBg}`, paddingLeft: "10px", marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
              <GraduationCap size={15} strokeWidth={2.5} /> Education
            </h2>
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p style={{ fontSize: "14px", fontWeight: "600", color: sidebarBg }}>{edu.school}</p>
                  <span style={{ fontSize: "12px", color: "#737373" }}>{dateRange(edu)}</span>
                </div>
                <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#555" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}{edu.gpa ? ` • GPA ${edu.gpa}` : ""}</p>
              </div>
            ))}
          </div>
        )}

        {projects.length > 0 && (
          <div data-section="projects" style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", color: sidebarBg, textTransform: "uppercase", letterSpacing: "1px", borderLeft: `3px solid ${sidebarBg}`, paddingLeft: "10px", marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
              <FolderGit size={15} strokeWidth={2.5} /> Projects
            </h2>
            {projects.map((proj) => (
              <div key={proj.id} style={{ marginBottom: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p style={{ fontSize: "14px", fontWeight: "600", color: sidebarBg }}>{proj.name}</p>
                  {proj.url && <span style={{ fontSize: "12px", color: pc }}>{proj.url}</span>}
                </div>
                {proj.description && <Bullets text={proj.description} style={{ fontSize: "13px", lineHeight: "1.5", color: customization?.textColor ? tc : "#555", marginTop: "2px" }} />}
                {proj.technologies && <p style={{ fontSize: "12px", color: "#6b6b6b", fontStyle: "italic" }}>Stack: {proj.technologies}</p>}
              </div>
            ))}
          </div>
        )}

        {licences.length > 0 && (
          <div data-section="licences" style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", color: sidebarBg, textTransform: "uppercase", letterSpacing: "1px", borderLeft: `3px solid ${sidebarBg}`, paddingLeft: "10px", marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
              <BadgeCheck size={15} strokeWidth={2.5} /> Licences &amp; Ratings
            </h2>
            {licenceItems(licences).map((cert) => (
              <div key={cert.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "14px", fontWeight: "600", color: sidebarBg }}>{cert.name}</p>
                <p style={{ fontSize: "13px", color: pc }}>{join([cert.issuer, cert.date])}</p>
                {cert.detail && <p style={{ fontSize: "13px", color: pc }}>{cert.detail}</p>}
                {cert.credentialId && <p style={{ fontSize: "12px", color: "#737373" }}>No. {cert.credentialId}</p>}
              </div>
            ))}
          </div>
        )}
        {certifications.length > 0 && (
          <div data-section="certifications" style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", color: sidebarBg, textTransform: "uppercase", letterSpacing: "1px", borderLeft: `3px solid ${sidebarBg}`, paddingLeft: "10px", marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Award size={15} strokeWidth={2.5} /> Certifications
            </h2>
            {certItems(certifications).map((cert) => (
              <div key={cert.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "14px", fontWeight: "600", color: sidebarBg }}>{cert.name}</p>
                <p style={{ fontSize: "13px", color: pc }}>{join([cert.issuer, cert.date])}</p>
                {cert.detail && <p style={{ fontSize: "13px", color: pc }}>{cert.detail}</p>}
                {cert.credentialId && <p style={{ fontSize: "12px", color: "#737373" }}>No. {cert.credentialId}</p>}
              </div>
            ))}
          </div>
        )}
        {languages.length > 0 && (
          <div data-section="languages" style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", color: sidebarBg, textTransform: "uppercase", letterSpacing: "1px", borderLeft: `3px solid ${sidebarBg}`, paddingLeft: "10px", marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Languages size={15} strokeWidth={2.5} /> Languages
            </h2>
            <p style={{ fontSize: "13px", color: pc }}>{languageLine(languages)}</p>
          </div>
        )}

        {custom.map((s) => (
          <div key={s.id} data-section={`custom:${s.id}`}>
            <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", color: sidebarBg, textTransform: "uppercase", letterSpacing: "1px", borderLeft: `3px solid ${sidebarBg}`, paddingLeft: "10px", marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
              <ListPlus size={15} strokeWidth={2.5} /> {s.title}
            </h2>
            <Bullets text={s.text} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555", marginTop: "6px" }} />
          </div>
        ))}
        {references.length > 0 && (
          <div data-section="references">
            <h2 style={{ fontFamily: hf, fontSize: "15px", fontWeight: "700", color: sidebarBg, textTransform: "uppercase", letterSpacing: "1px", borderLeft: `3px solid ${sidebarBg}`, paddingLeft: "10px", marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Users size={15} strokeWidth={2.5} /> References
            </h2>
            {references.map((ref) => (
              <div key={ref.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "14px", fontWeight: "600", color: sidebarBg }}>{ref.name}</p>
                <p style={{ fontSize: "13px", color: customization?.textColor ? tc : "#555" }}>{join([ref.title, ref.company], ", ")}</p>
                {ref.relationship && <p style={{ fontSize: "12px", color: pc, fontStyle: "italic" }}>{ref.relationship}</p>}
                {ref.email && <p style={{ fontSize: "12px", color: "#737373" }}>{ref.email}</p>}
                {ref.phone && <p style={{ fontSize: "12px", color: "#737373" }}>{ref.phone}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};