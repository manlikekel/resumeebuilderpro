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

const defaultResumeData: ResumeData = {
  personal: {
    name: "Alex Johnson",
    title: "Senior Software Engineer",
    email: "alex@example.com",
    phone: "+1 (555) 234-5678",
    location: "San Francisco, CA",
    website: "alexjohnson.dev",
    linkedin: "linkedin.com/in/alexjohnson",
    summary: "Results-driven software engineer with 7+ years of experience designing and implementing scalable web applications. Passionate about clean architecture, system design, and building impactful products that users love.",
  },
  experience: [
    {
      id: "exp-1",
      company: "TechVision Inc.",
      position: "Senior Software Engineer",
      startDate: "Jan 2021",
      endDate: "",
      current: true,
      description: "• Led migration to microservices architecture, reducing system latency by 40%\n• Architected real-time data pipeline processing 1M+ events daily\n• Mentored team of 5 junior engineers across multiple high-impact projects\n• Implemented comprehensive testing strategy reducing production bugs by 60%",
    },
    {
      id: "exp-2",
      company: "StartupHub",
      position: "Software Engineer",
      startDate: "Mar 2018",
      endDate: "Dec 2020",
      current: false,
      description: "• Built React-based dashboard used by 50K+ monthly active users\n• Reduced API response time by 60% through database query optimization\n• Integrated payment systems processing $2M+ monthly transactions\n• Collaborated with design team to improve user experience metrics by 35%",
    },
  ],
  education: [
    {
      id: "edu-1",
      school: "University of California, Berkeley",
      degree: "Bachelor of Science",
      field: "Computer Science",
      startDate: "2014",
      endDate: "2018",
      gpa: "3.8",
    },
  ],
  skills: [
    { id: "s1", name: "React / TypeScript", level: 5, category: "Frontend" },
    { id: "s2", name: "Node.js / Express", level: 4, category: "Backend" },
    { id: "s3", name: "PostgreSQL / Redis", level: 4, category: "Database" },
    { id: "s4", name: "AWS / Docker", level: 4, category: "DevOps" },
    { id: "s5", name: "System Design", level: 5, category: "Architecture" },
    { id: "s6", name: "GraphQL / REST APIs", level: 4, category: "API" },
    { id: "s7", name: "Python / Django", level: 3, category: "Backend" },
    { id: "s8", name: "Vue.js", level: 3, category: "Frontend" },
  ],
  projects: [
    {
      id: "p1",
      name: "DevCLI Toolkit",
      description: "Open-source CLI tool with 2K+ GitHub stars enabling automated code generation and project scaffolding for React applications. Featured in several tech newsletters.",
      url: "github.com/alex/devcli",
      technologies: "Node.js, TypeScript, Commander.js",
    },
    {
      id: "p2",
      name: "Real-time Analytics Dashboard",
      description: "Built comprehensive analytics platform processing 500K+ daily events with interactive visualizations and custom reporting features.",
      url: "analytics.alexjohnson.dev",
      technologies: "React, D3.js, WebSocket, PostgreSQL",
    },
  ],
  certifications: [
    {
      id: "cert-1",
      name: "AWS Solutions Architect – Associate",
      issuer: "Amazon Web Services",
      date: "2022",
      credentialId: "AWS-SAA-2022-12345",
      url: "aws.amazon.com/certification",
    },
  ],
  references: [],
  licences: [],
  languages: [],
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
};

/** Clearly fake example, only ever shown in thumbnails or when the user asks for it. */
export const sampleResumeData = defaultResumeData;

export const newTemplates: TemplateId[] = ['flagship', 'sterling', 'atlas', 'monogram'];

export const templateIds = Object.keys(templateNames) as TemplateId[];

export const isTemplateId = (v: unknown): v is TemplateId =>
  typeof v === "string" && Object.prototype.hasOwnProperty.call(templateNames, v);

export const isEmptyResume = (d: ResumeData): boolean =>
  !Object.values(d.personal).some(Boolean) &&
  ![d.experience, d.education, d.skills, d.projects, d.certifications, d.references, d.licences, d.languages].some((a) => a.length);

