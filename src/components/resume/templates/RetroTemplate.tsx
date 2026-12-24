import { ResumeData, ResumeCustomization } from "@/types/resume";
import { User, Briefcase, GraduationCap, Wrench, FolderGit, Award, BadgeCheck, Languages, ListPlus, Users } from "lucide-react";
import { Bullets, certItems, dateRange, join, languageLine, licenceItems } from "./shared";

interface Props {
  data: ResumeData;
  customization?: ResumeCustomization;
}

export const RetroTemplate = ({ data, customization }: Props) => {
  const { personal, experience, education, skills, projects, certifications, references, licences, languages, custom } = data;
  const pc = customization?.primaryColor || "#8d6e63";
  const tc = customization?.textColor || "#3e2723";
  const bg = customization?.backgroundColor || "#fdf6ec";
  const hf = customization?.headingFont || "'Resume Cousine', monospace";
  const bf = customization?.bodyFont || "'Resume Cousine', monospace";

  return (
    <div style={{ fontFamily: bf, color: tc, backgroundColor: bg, width: "794px", minHeight: "1123px", boxSizing: "border-box", padding: "44px 50px" }}>
      <div style={{ border: `3px double ${pc}`, padding: "20px 24px", marginBottom: "20px", textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "16px", marginBottom: "8px" }}>
          {personal.photo && <img src={personal.photo} alt="" style={{ width: "64px", height: "64px", borderRadius: "50%", objectFit: "cover", border: `2px solid ${pc}`, flexShrink: 0 }} />}
          <div>
            <h1 style={{ fontFamily: hf, fontSize: "28px", fontWeight: "700", margin: "0", letterSpacing: "2px", textTransform: "uppercase" }}>{personal.name || "YOUR NAME"}</h1>
            {personal.title && <p style={{ fontSize: "14px", color: pc, letterSpacing: "3px", textTransform: "uppercase" }}>{personal.title}</p>}
          </div>
        </div>
        <div style={{ fontSize: "12px", color: pc, display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>| {personal.phone}</span>}
          {personal.location && <span>| {personal.location}</span>}
          {personal.website && <span>| {personal.website}</span>}
          {personal.linkedin && <span>| {personal.linkedin}</span>}
        </div>
      </div>

      {personal.summary && (
        <div data-section="summary" style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: `1px dashed ${pc}`, paddingBottom: "4px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <User size={14} strokeWidth={2.5} /> ~ About ~
          </h2>
          <Bullets text={personal.summary} style={{ fontSize: "13px", lineHeight: "1.7", color: customization?.textColor ? tc : "#5d4037" }} />
        </div>
      )}
      {experience.length > 0 && (
        <div data-section="experience" style={{ marginBottom: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: `1px dashed ${pc}`, paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Briefcase size={14} strokeWidth={2.5} /> ~ Experience ~
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <p style={{ fontSize: "14px", fontWeight: "700" }}>{exp.position}</p>
                <span style={{ fontSize: "12px", color: pc }}>{dateRange(exp)}</span>
              </div>
              <p style={{ fontSize: "13px", color: pc, marginBottom: "4px" }}>{exp.company}</p>
              {exp.description && <Bullets text={exp.description} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#5d4037" }} />}
            </div>
          ))}
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        <div>
          {education.length > 0 && (
            <div data-section="education" style={{ marginBottom: "16px" }}>
              <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: `1px dashed ${pc}`, paddingBottom: "4px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                <GraduationCap size={14} strokeWidth={2.5} /> ~ Education ~
              </h2>
              {education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: "8px" }}>
                  <p style={{ fontSize: "13px", fontWeight: "700" }}>{edu.school}</p>
                  <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#5d4037" }}>{edu.degree}{edu.field ? `, ${edu.field}` : ""}{edu.gpa ? ` • GPA ${edu.gpa}` : ""}</p>
                  <p style={{ fontSize: "12px", color: pc }}>{dateRange(edu)}</p>
                </div>
              ))}
            </div>
          )}
          {projects.length > 0 && (
            <div data-section="projects">
              <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: `1px dashed ${pc}`, paddingBottom: "4px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                <FolderGit size={14} strokeWidth={2.5} /> ~ Projects ~
              </h2>
              {projects.map((p) => (
                <div key={p.id} style={{ marginBottom: "8px" }}>
                  <p style={{ fontSize: "13px", fontWeight: "700" }}>» {p.name}</p>
                  {p.description && <Bullets text={p.description} style={{ fontSize: "12px", color: customization?.textColor ? tc : "#5d4037", lineHeight: "1.5" }} />}
                  {p.technologies && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#5d4037", lineHeight: "1.5", fontStyle: "italic" }}>{p.technologies}</p>}
                  {p.url && <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#5d4037", lineHeight: "1.5" }}>{p.url}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          {skills.length > 0 && (
            <div data-section="skills">
              <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: `1px dashed ${pc}`, paddingBottom: "4px", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                <Wrench size={14} strokeWidth={2.5} /> ~ Skills ~
              </h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {skills.map((s) => (
                  <span key={s.id} style={{ border: `1px solid ${pc}`, fontSize: "12px", padding: "3px 8px", color: tc }}>[ {s.name} ]</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      {licences.length > 0 && (
        <div data-section="licences" style={{ marginTop: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: `1px dashed ${pc}`, paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
            <BadgeCheck size={14} strokeWidth={2.5} /> ~ Licences &amp; Ratings ~
          </h2>
          {licenceItems(licences).map((cert) => (
            <div key={cert.id} style={{ marginBottom: "8px" }}>
              <p style={{ fontSize: "13px", fontWeight: "700" }}>» {cert.name}</p>
              <p style={{ fontSize: "12px", color: pc }}>{join([cert.issuer, cert.date])}</p>
              {cert.credentialId && <p style={{ fontSize: "12px", color: pc }}>No. {cert.credentialId}</p>}
              {cert.detail && <p style={{ fontSize: "12px", color: pc }}>{cert.detail}</p>}
            </div>
          ))}
        </div>
      )}
      {certifications.length > 0 && (
        <div data-section="certifications" style={{ marginTop: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: `1px dashed ${pc}`, paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Award size={14} strokeWidth={2.5} /> ~ Certifications ~
          </h2>
          {certItems(certifications).map((cert) => (
            <div key={cert.id} style={{ marginBottom: "8px" }}>
              <p style={{ fontSize: "13px", fontWeight: "700" }}>» {cert.name}</p>
              <p style={{ fontSize: "12px", color: pc }}>{join([cert.issuer, cert.date])}</p>
              {cert.credentialId && <p style={{ fontSize: "12px", color: pc }}>No. {cert.credentialId}</p>}
              {cert.detail && <p style={{ fontSize: "12px", color: pc }}>{cert.detail}</p>}
            </div>
          ))}
        </div>
      )}
      {languages.length > 0 && (
        <div data-section="languages" style={{ marginTop: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: `1px dashed ${pc}`, paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Languages size={14} strokeWidth={2.5} /> ~ Languages ~
          </h2>
          <p style={{ fontSize: "12px", color: pc }}>{languageLine(languages)}</p>
        </div>
      )}
      {custom.map((s) => (
        <div key={s.id} data-section={`custom:${s.id}`} style={{ marginTop: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: `1px dashed ${pc}`, paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
            <ListPlus size={14} strokeWidth={2.5} /> ~ {s.title} ~
          </h2>
          <Bullets text={s.text} style={{ fontSize: "13px", lineHeight: "1.6", color: customization?.textColor ? tc : "#5d4037" }} />
        </div>
      ))}
      {references.length > 0 && (
        <div data-section="references" style={{ marginTop: "18px" }}>
          <h2 style={{ fontFamily: hf, fontSize: "14px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "2px", borderBottom: `1px dashed ${pc}`, paddingBottom: "4px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Users size={14} strokeWidth={2.5} /> ~ References ~
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            {references.map((ref) => (
              <div key={ref.id} style={{ border: `1px solid ${pc}`, padding: "8px" }}>
                <p style={{ fontSize: "12px", fontWeight: "700" }}>{ref.name}</p>
                <p style={{ fontSize: "12px", color: customization?.textColor ? tc : "#5d4037" }}>{join([ref.title, ref.company], ", ")}</p>
                {ref.email && <p style={{ fontSize: "12px", color: pc }}>{ref.email}</p>}
                {ref.relationship && <p style={{ fontSize: "12px", color: pc }}>{ref.relationship}</p>}
                {ref.phone && <p style={{ fontSize: "12px", color: pc }}>{ref.phone}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};