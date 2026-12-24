import { CSSProperties } from "react";
import { Globe, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Certification, Language, Licence } from "@/types/resume";

/** Joins the parts that are filled in, so blank fields never leave stray separators. */
export const join = (parts: (string | undefined | false)[], sep = " • ") => parts.filter(Boolean).join(sep);

export const dateRange = (i: { startDate: string; endDate: string; current?: boolean }) =>
  join([i.startDate, i.current ? "Present" : i.endDate], " — ");

/** Certifications and licences share one shape, so each template styles both the same way. */
export interface CredentialItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId: string;
  detail: string;
}

export const certItems = (certs: Certification[]): CredentialItem[] => certs.map((c) => ({ ...c, detail: c.url }));

export const licenceItems = (licences: Licence[]): CredentialItem[] =>
  licences.map((l) => ({
    id: l.id,
    name: l.name,
    issuer: l.authority,
    date: l.expiry ? `Valid to ${l.expiry}` : "",
    credentialId: l.number,
    detail: l.ratings ? `Ratings: ${l.ratings}` : "",
  }));

export const languageLine = (languages: Language[]) =>
  languages.filter((l) => l.name).map((l) => (l.level ? `${l.name} (${l.level})` : l.name)).join(" • ");

const BULLET = /^\s*[•\-*–▪]\s+|^\s*•/;

/** Multi-line text, one block per line, so pages can break between bullets and wrapped lines hang. */
export const Bullets = ({ text, style }: { text: string; style?: CSSProperties }) => (
  <div className="resume-lines" style={style}>
    {text.split("\n").filter((l) => l.trim()).map((line, i) =>
      BULLET.test(line) ? (
        <p key={i} style={{ paddingLeft: "0.9em", textIndent: "-0.9em" }}>• {line.replace(BULLET, "")}</p>
      ) : (
        <p key={i}>{line}</p>
      ),
    )}
  </div>
);

const ICONS = { email: Mail, phone: Phone, location: MapPin, website: Globe, linkedin: Linkedin };

export const ContactIcon = ({ kind }: { kind: keyof typeof ICONS }) => {
  const Icon = ICONS[kind];
  return <Icon size={12} strokeWidth={2} style={{ display: "inline-block", verticalAlign: "-2px", marginRight: "5px" }} />;
};
