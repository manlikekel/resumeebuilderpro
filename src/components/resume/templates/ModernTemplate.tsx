import { ResumeData, ResumeCustomization } from "@/types/resume";
import { User, Briefcase, GraduationCap, Wrench, FolderGit, Award, Users } from "lucide-react";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const ModernTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references } = data;
  const pc = customization?.primaryColor || "#5b9bd5";
  const tc = customization?.textColor || "#1a1a1a";
  const bg = customization?.backgroundColor || "#ffffff";
  const hf = customization?.headingFont || "'Inter', 'Helvetica Neue', Arial, sans-serif";
  const bf = customization?.bodyFont || "'Inter', 'Helvetica Neue', Arial, sans-serif";
  const sidebarBg = customization?.primaryColor ? customization.primaryColor + "ee" : "#1a2744";
  const sidebarAccent = customization?.primaryColor || "#93b4e8";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", display: "flex", boxSizing: "border-box" }}>
      <div style={{ width: "280px", minWidth: "280px", backgroundColor: sidebarBg, color: "#e8eaf6", padding: "40px 28px" }}>
        <div style={{ marginBottom: "32px" }}>
          {personal.photo && <img src={personal.photo} alt="" style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover", marginBottom: "14px", border: `3px solid ${pc}` }} />}
          <h1 style={{ fontFamily: hf, fontSize: "22px", fontWeight: "700", color: "#ffffff", lineHeight: "1.2", marginBottom: "6px" }}>{personal.name || "Your Name"}</h1>
          {personal.title && <p style={{ fontSize: "12px", color: sidebarAccent, fontWeight: "400", textTransform: "uppercase", letterSpacing: "0.5px" }}>{personal.title}</p>}
        </div>
        <div style={{ marginBottom: "28px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "10px", textTransform: "uppercase", letterSpacing: "2px", color: sidebarAccent, marginBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "6px" }}>Contact</h2>
          {[{ label: "Email", val: personal.email }, { label: "Phone", val: personal.phone }, { label: "Location", val: personal.location }, { label: "Website", val: personal.website }, { label: "LinkedIn", val: personal.linkedin }].filter(i => i.val).map(item => (
            <div key={item.label} style={{ marginBottom: "8px" }}>
              <p style={{ fontSize: "9px", textTransform: "uppercase", color: sidebarAccent, marginBottom: "1px" }}>{item.label}</p>
              <p style={{ fontSize: "11px", color: "#e0e7ff", wordBreak: "break-all" }}>{item.val}</p>
            </div>
          ))}
        </div>
        {skills.length > 0 && (
          <div>
            <h2 style={{ fontFamily: hf, fontSize: "10px", textTransform: "uppercase", letterSpacing: "2px", color: sidebarAccent, marginBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "6px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Wrench size={10} strokeWidth={2.5} /> Skills
            </h2>
            {skills.map((skill) => (
              <div key={skill.id} style={{ marginBottom: "10px" }}>
                <span style={{ fontSize: "11px", color: "#e0e7ff" }}>{skill.name}</span>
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
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", color: sidebarBg, textTransform: "uppercase", letterSpacing: "1px", borderLeft: `3px solid ${sidebarBg}`, paddingLeft: "10px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
              <User size={14} strokeWidth={2.5} /> Profile
            </h2>
            <p style={{ fontSize: "11px", lineHeight: "1.7", color: customization?.textColor ? tc : "#555" }}>{personal.summary}</p>
          </div>
        )}

        {experience.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", color: sidebarBg, textTransform: "uppercase", letterSpacing: "1px", borderLeft: `3px solid ${sidebarBg}`, paddingLeft: "10px", marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Briefcase size={14} strokeWidth={2.5} /> Experience
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <p style={{ fontSize: "13px", fontWeight: "600", color: sidebarBg }}>{exp.position}</p>
                    <p style={{ fontSize: "11px", color: pc, fontWeight: "500" }}>{exp.company}</p>
                  </div>
                  <span style={{ fontSize: "10px", color: "#999", whiteSpace: "nowrap", marginLeft: "8px" }}>{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
                </div>
                {exp.description && <p style={{ fontSize: "10.5px", lineHeight: "1.6", color: customization?.textColor ? tc : "#555", marginTop: "6px", whiteSpace: "pre-line" }}>{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {education.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", color: sidebarBg, textTransform: "uppercase", letterSpacing: "1px", borderLeft: `3px solid ${sidebarBg}`, paddingLeft: "10px", marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
              <GraduationCap size={14} strokeWidth={2.5} /> Education
            </h2>
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p style={{ fontSize: "13px", fontWeight: "600", color: sidebarBg }}>{edu.school}</p>
                  <span style={{ fontSize: "10px", color: "#999" }}>{edu.startDate} — {edu.endDate}</span>
                </div>
                <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#555" }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}{edu.gpa ? ` • GPA ${edu.gpa}` : ""}</p>
              </div>
            ))}
          </div>
        )}

        {projects.length > 0 && (
          <div>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", color: sidebarBg, textTransform: "uppercase", letterSpacing: "1px", borderLeft: `3px solid ${sidebarBg}`, paddingLeft: "10px", marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
              <FolderGit size={14} strokeWidth={2.5} /> Projects
            </h2>
            {projects.map((proj) => (
              <div key={proj.id} style={{ marginBottom: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p style={{ fontSize: "12px", fontWeight: "600", color: sidebarBg }}>{proj.name}</p>
                  {proj.url && <span style={{ fontSize: "10px", color: pc }}>{proj.url}</span>}
                </div>
                <p style={{ fontSize: "10.5px", lineHeight: "1.5", color: customization?.textColor ? tc : "#555", marginTop: "2px" }}>{proj.description}</p>
                {proj.technologies && <p style={{ fontSize: "10px", color: "#888", fontStyle: "italic" }}>Stack: {proj.technologies}</p>}
              </div>
            ))}
          </div>
        )}

        {certifications.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", color: sidebarBg, textTransform: "uppercase", letterSpacing: "1px", borderLeft: `3px solid ${sidebarBg}`, paddingLeft: "10px", marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Award size={14} strokeWidth={2.5} /> Certifications
            </h2>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "12px", fontWeight: "600", color: sidebarBg }}>{cert.name}</p>
                <p style={{ fontSize: "11px", color: pc }}>{cert.issuer} • {cert.date}</p>
                {cert.credentialId && <p style={{ fontSize: "10px", color: "#999" }}>ID: {cert.credentialId}</p>}
              </div>
            ))}
          </div>
        )}

        {references.length > 0 && (
          <div>
            <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", color: sidebarBg, textTransform: "uppercase", letterSpacing: "1px", borderLeft: `3px solid ${sidebarBg}`, paddingLeft: "10px", marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Users size={14} strokeWidth={2.5} /> References
            </h2>
            {references.map((ref) => (
              <div key={ref.id} style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "12px", fontWeight: "600", color: sidebarBg }}>{ref.name}</p>
                <p style={{ fontSize: "11px", color: customization?.textColor ? tc : "#555" }}>{ref.title}{ref.company ? `, ${ref.company}` : ""}</p>
                {ref.relationship && <p style={{ fontSize: "10px", color: pc, fontStyle: "italic" }}>{ref.relationship}</p>}
                {ref.email && <p style={{ fontSize: "10px", color: "#999" }}>{ref.email}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
