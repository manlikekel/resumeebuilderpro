export interface PersonalInfo {
  name: string;
  title: string;
  photo?: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  summary: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1-5
  category: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  url: string;
  technologies: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId: string;
  url: string;
}

export interface ResumeCustomization {
  primaryColor: string;
  textColor: string;
  backgroundColor: string;
  headingFont: string;
  bodyFont: string;
  /** Section keys in the user's order; the design's own order when absent */
  order?: string[];
  hidden?: string[];
  paper?: 'a4' | 'letter';
  onePage?: boolean;
}

export const defaultCustomization: ResumeCustomization = {
  primaryColor: '',
  textColor: '',
  backgroundColor: '',
  headingFont: '',
  bodyFont: '',
};

export const fontOptions = [
  { label: 'Template default', value: '' },
  { label: 'Arial style (Arimo)', value: "'Resume Arimo', sans-serif" },
  { label: 'Inter', value: "'Resume Inter', sans-serif" },
  { label: 'Source Sans', value: "'Resume Source Sans', sans-serif" },
  { label: 'Times style (Tinos)', value: "'Resume Tinos', serif" },
  { label: 'Georgia style (Gelasio)', value: "'Resume Gelasio', serif" },
  { label: 'Garamond', value: "'Resume EB Garamond', serif" },
  { label: 'Courier style (Cousine)', value: "'Resume Cousine', monospace" },
];

export interface Licence {
  id: string;
  name: string;
  authority: string;
  number: string;
  ratings: string;
  expiry: string;
}

export interface Language {
  id: string;
  name: string;
  level: string;
}

export interface CustomSection {
  id: string;
  title: string;
  text: string;
}

export interface CoverLetter {
  id: string;
  title: string;
  body: string;
  updatedAt: number;
}

export interface Reference {
  id: string;
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  relationship: string;
}

export interface ResumeData {
  personal: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  references: Reference[];
  licences: Licence[];
  languages: Language[];
  custom: CustomSection[];
}

export type TemplateId = 'flagship' | 'sterling' | 'atlas' | 'monogram' | 'classic' | 'modern' | 'creative' | 'minimal' | 'executive' | 'professional' | 'elegant' | 'tech' | 'bold' | 'compact' | 'artistic' | 'academic' | 'gradient' | 'retro' | 'nordic' | 'infographic';

export const templateNames: Record<TemplateId, string> = {
  flagship: 'Flagship',
  sterling: 'Sterling',
  atlas: 'Atlas',
  monogram: 'Monogram',
  classic: 'Classic',
  modern: 'Modern',
  creative: 'Creative',
  minimal: 'Minimal',
  executive: 'Executive',
  professional: 'Professional',
  elegant: 'Elegant',
  tech: 'Tech',
  bold: 'Bold',
  compact: 'Compact',
  artistic: 'Artistic',
  academic: 'Academic',
  gradient: 'Gradient',
  retro: 'Retro',
  nordic: 'Nordic',
  infographic: 'Infographic',
};

export const templateDescriptions: Record<TemplateId, string> = {
  flagship: 'Section names in a left rail, one clear reading column',
  sterling: 'Centred serif letterhead between fine rules',
  atlas: 'Work history first, quick facts in a pale side column',
  monogram: 'Your initials or photo in a solid block',
  classic: 'Traditional black & white with clean typography',
  modern: 'Two-column layout with dark sidebar',
  creative: 'Bold gradient header with modern styling',
  minimal: 'Ultra-clean design with lots of whitespace',
  executive: 'Premium dark theme with gold accents',
  professional: 'Corporate blue with structured sections',
  elegant: 'Sophisticated serif font with warm accents',
  tech: 'Dark terminal-inspired developer aesthetic',
  bold: 'High contrast with strong typography',
  compact: 'Dense three-column layout for more content',
  artistic: 'Purple sidebar with creative color blocks',
  academic: 'Traditional academic CV format',
  gradient: 'Modern purple-blue gradient accents',
  retro: 'Vintage typewriter-inspired design',
  nordic: 'Scandinavian minimalism with light blues',
  infographic: 'Visual timeline with skill indicators',
};

export const emptyResumeData: ResumeData = {
  personal: { name: "", title: "", email: "", phone: "", location: "", website: "", linkedin: "", summary: "" },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  references: [],
  licences: [],
  languages: [],
  custom: [],
};

export const newTemplates: TemplateId[] = ['flagship', 'sterling', 'atlas', 'monogram'];

export const templateIds = Object.keys(templateNames) as TemplateId[];

export const isTemplateId = (v: unknown): v is TemplateId =>
  typeof v === "string" && Object.prototype.hasOwnProperty.call(templateNames, v);

export const isEmptyResume = (d: ResumeData): boolean =>
  !Object.values(d.personal).some(Boolean) &&
  ![d.experience, d.education, d.skills, d.projects, d.certifications, d.references, d.licences, d.languages, d.custom].some((a) => a.length);

