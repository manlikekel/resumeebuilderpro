import { useRef } from "react";
import { ResumeData, Experience, Education, Skill, Project, Certification, Reference } from "@/types/resume";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Trash2, Briefcase, GraduationCap, Zap, FolderOpen, User, Camera, X, Award, Users } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { SortableList } from "./SortableList";

interface Props {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

const generateId = () => Math.random().toString(36).substring(2, 9);

const inputClass = "bg-form-input border-border";

export const ResumeEditor = ({ data, onChange }: Props) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updatePersonal = (field: keyof ResumeData["personal"], value: string) => {
    onChange({ ...data, personal: { ...data.personal, [field]: value } });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      onChange({ ...data, personal: { ...data.personal, photo: reader.result as string } });
    };
    reader.readAsDataURL(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removePhoto = () => {
    onChange({ ...data, personal: { ...data.personal, photo: undefined } });
  };

  // Experience helpers
  const addExperience = () => {
    onChange({
      ...data,
      experience: [...data.experience, { id: generateId(), company: "", position: "", startDate: "", endDate: "", current: false, description: "" }],
    });
  };
  const updateExperience = (id: string, field: keyof Experience, value: string | boolean) => {
    onChange({
      ...data,
      experience: data.experience.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    });
  };
  const removeExperience = (id: string) => {
    onChange({ ...data, experience: data.experience.filter((e) => e.id !== id) });
  };

  // Education helpers
  const addEducation = () => {
    onChange({
      ...data,
      education: [...data.education, { id: generateId(), school: "", degree: "", field: "", startDate: "", endDate: "", gpa: "" }],
    });
  };
  const updateEducation = (id: string, field: keyof Education, value: string) => {
    onChange({
      ...data,
      education: data.education.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    });
  };
  const removeEducation = (id: string) => {
    onChange({ ...data, education: data.education.filter((e) => e.id !== id) });
  };

  // Skills helpers
  const addSkill = () => {
    onChange({
      ...data,
      skills: [...data.skills, { id: generateId(), name: "", level: 3, category: "" }],
    });
  };
  const updateSkill = (id: string, field: keyof Skill, value: string | number) => {
    onChange({
      ...data,
      skills: data.skills.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    });
  };
  const removeSkill = (id: string) => {
    onChange({ ...data, skills: data.skills.filter((s) => s.id !== id) });
  };

  // Projects helpers
  const addProject = () => {
    onChange({
      ...data,
      projects: [...data.projects, { id: generateId(), name: "", description: "", url: "", technologies: "" }],
    });
  };
  const updateProject = (id: string, field: keyof Project, value: string) => {
    onChange({
      ...data,
      projects: data.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    });
  };
  const removeProject = (id: string) => {
    onChange({ ...data, projects: data.projects.filter((p) => p.id !== id) });
  };

  // Certification helpers
  const addCertification = () => {
    onChange({
      ...data,
      certifications: [...data.certifications, { id: generateId(), name: "", issuer: "", date: "", credentialId: "", url: "" }],
    });
  };
  const updateCertification = (id: string, field: keyof Certification, value: string) => {
    onChange({
      ...data,
      certifications: data.certifications.map((c) => (c.id === id ? { ...c, [field]: value } : c)),
    });
  };
  const removeCertification = (id: string) => {
    onChange({ ...data, certifications: data.certifications.filter((c) => c.id !== id) });
  };

  // Reference helpers
  const addReference = () => {
    onChange({
      ...data,
      references: [...data.references, { id: generateId(), name: "", title: "", company: "", email: "", phone: "", relationship: "" }],
    });
  };
  const updateReference = (id: string, field: keyof Reference, value: string) => {
    onChange({
      ...data,
      references: data.references.map((r) => (r.id === id ? { ...r, [field]: value } : r)),
    });
  };
  const removeReference = (id: string) => {
    onChange({ ...data, references: data.references.filter((r) => r.id !== id) });
  };

  return (
    <div className="space-y-8">
      {/* Personal Information */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <User className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Personal Information</h3>
        </div>

        {/* Photo Upload */}
        <div className="flex items-center gap-4 mb-4">
          <div className="relative">
            {data.personal.photo ? (
              <div className="relative">
                <img
                  src={data.personal.photo}
                  alt="Profile"
                  className="w-20 h-20 rounded-full object-cover border-2 border-border"
                />
                <button
                  onClick={removePhoto}
                  className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground rounded-full p-0.5 hover:opacity-80"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-20 h-20 rounded-full border-2 border-dashed border-border bg-muted flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-colors"
              >
                <Camera className="h-5 w-5 text-muted-foreground" />
                <span className="text-[10px] text-muted-foreground mt-1">Add Photo</span>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
          </div>
          {data.personal.photo && (
            <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} className="gap-1">
              <Camera className="h-3.5 w-3.5" /> Change Photo
            </Button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Full Name</Label>
            <Input value={data.personal.name} onChange={(e) => updatePersonal("name", e.target.value)} className={inputClass} />
          </div>
          <div className="space-y-2">
            <Label>Professional Title</Label>
            <Input value={data.personal.title} onChange={(e) => updatePersonal("title", e.target.value)} className={inputClass} />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input type="email" value={data.personal.email} onChange={(e) => updatePersonal("email", e.target.value)} className={inputClass} />
          </div>
          <div className="space-y-2">
            <Label>Phone</Label>
            <Input value={data.personal.phone} onChange={(e) => updatePersonal("phone", e.target.value)} className={inputClass} />
          </div>
          <div className="space-y-2">
            <Label>Location</Label>
            <Input value={data.personal.location} onChange={(e) => updatePersonal("location", e.target.value)} className={inputClass} />
          </div>
          <div className="space-y-2">
            <Label>LinkedIn</Label>
            <Input value={data.personal.linkedin} onChange={(e) => updatePersonal("linkedin", e.target.value)} className={inputClass} />
          </div>
          <div className="space-y-2">
            <Label>Website</Label>
            <Input value={data.personal.website} onChange={(e) => updatePersonal("website", e.target.value)} className={inputClass} />
          </div>
        </div>
        <div className="space-y-2 mt-4">
          <Label>Professional Summary</Label>
          <Textarea value={data.personal.summary} onChange={(e) => updatePersonal("summary", e.target.value)} className={`${inputClass} min-h-[100px]`} />
        </div>
      </section>

      <Separator className="bg-border" />

      {/* Experience */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Professional Experience</h3>
          </div>
          <Button variant="outline" size="sm" onClick={addExperience} className="gap-1">
            <Plus className="h-4 w-4" /> Add Experience
          </Button>
        </div>
        <div className="space-y-6">
          <SortableList
            items={data.experience}
            onReorder={(experience) => onChange({ ...data, experience })}
            renderItem={(exp, index, handle) => (
              <div className="relative rounded-lg border border-border bg-card p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {handle}
                    <span className="text-sm font-medium text-muted-foreground">Experience #{index + 1}</span>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeExperience(exp.id)} className="h-8 w-8 text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Position / Job Title</Label>
                    <Input value={exp.position} onChange={(e) => updateExperience(exp.id, "position", e.target.value)} className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>Company</Label>
                    <Input value={exp.company} onChange={(e) => updateExperience(exp.id, "company", e.target.value)} className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>Start Date</Label>
                    <Input value={exp.startDate} onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)} placeholder="e.g. Jan 2021" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>End Date</Label>
                    <Input value={exp.endDate} onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)} placeholder="e.g. Dec 2023" disabled={exp.current} className={inputClass} />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox
                    checked={exp.current}
                    onCheckedChange={(checked) => updateExperience(exp.id, "current", !!checked)}
                  />
                  <Label className="text-sm cursor-pointer">I currently work here</Label>
                </div>
                <div className="space-y-2">
                  <Label>Description (use bullet points with •)</Label>
                  <Textarea
                    value={exp.description}
                    onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                    className={`${inputClass} min-h-[100px]`}
                    placeholder="• Describe your achievements and responsibilities"
                  />
                </div>
              </div>
            )}
          />
          {data.experience.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">No experience added yet. Click "Add Experience" to begin.</p>
          )}
        </div>
      </section>

      <Separator className="bg-border" />

      {/* Education */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Education</h3>
          </div>
          <Button variant="outline" size="sm" onClick={addEducation} className="gap-1">
            <Plus className="h-4 w-4" /> Add Education
          </Button>
        </div>
        <div className="space-y-6">
          <SortableList
            items={data.education}
            onReorder={(education) => onChange({ ...data, education })}
            renderItem={(edu, index, handle) => (
              <div className="relative rounded-lg border border-border bg-card p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {handle}
                    <span className="text-sm font-medium text-muted-foreground">Education #{index + 1}</span>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeEducation(edu.id)} className="h-8 w-8 text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2 col-span-2">
                    <Label>School / University</Label>
                    <Input value={edu.school} onChange={(e) => updateEducation(edu.id, "school", e.target.value)} className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>Degree</Label>
                    <Input value={edu.degree} onChange={(e) => updateEducation(edu.id, "degree", e.target.value)} placeholder="e.g. Bachelor of Science" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>Field of Study</Label>
                    <Input value={edu.field} onChange={(e) => updateEducation(edu.id, "field", e.target.value)} placeholder="e.g. Computer Science" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>Start Date</Label>
                    <Input value={edu.startDate} onChange={(e) => updateEducation(edu.id, "startDate", e.target.value)} placeholder="e.g. 2014" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>End Date</Label>
                    <Input value={edu.endDate} onChange={(e) => updateEducation(edu.id, "endDate", e.target.value)} placeholder="e.g. 2018" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>GPA (optional)</Label>
                    <Input value={edu.gpa} onChange={(e) => updateEducation(edu.id, "gpa", e.target.value)} placeholder="e.g. 3.8" className={inputClass} />
                  </div>
                </div>
              </div>
            )}
          />
          {data.education.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">No education added yet. Click "Add Education" to begin.</p>
          )}
        </div>
      </section>

      <Separator className="bg-border" />

      {/* Skills */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Skills</h3>
          </div>
          <Button variant="outline" size="sm" onClick={addSkill} className="gap-1">
            <Plus className="h-4 w-4" /> Add Skill
          </Button>
        </div>
        <div className="space-y-3">
          <SortableList
            items={data.skills}
            onReorder={(skills) => onChange({ ...data, skills })}
            renderItem={(skill, _index, handle) => (
              <div className="flex items-center gap-2">
                {handle}
                <Input
                  value={skill.name}
                  onChange={(e) => updateSkill(skill.id, "name", e.target.value)}
                  placeholder="Skill name"
                  className={`${inputClass} flex-1`}
                />
                <select
                  value={skill.level}
                  onChange={(e) => updateSkill(skill.id, "level", parseInt(e.target.value))}
                  className="h-10 rounded-md border border-border bg-form-input px-3 text-sm text-foreground"
                >
                  {[1, 2, 3, 4, 5].map((l) => (
                    <option key={l} value={l}>{"★".repeat(l)}{"☆".repeat(5 - l)}</option>
                  ))}
                </select>
                <Button variant="ghost" size="icon" onClick={() => removeSkill(skill.id)} className="h-8 w-8 text-destructive hover:text-destructive shrink-0">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            )}
          />
          {data.skills.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">No skills added yet. Click "Add Skill" to begin.</p>
          )}
        </div>
      </section>

      <Separator className="bg-border" />

      {/* Projects */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <FolderOpen className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Projects</h3>
          </div>
          <Button variant="outline" size="sm" onClick={addProject} className="gap-1">
            <Plus className="h-4 w-4" /> Add Project
          </Button>
        </div>
        <div className="space-y-6">
          <SortableList
            items={data.projects}
            onReorder={(projects) => onChange({ ...data, projects })}
            renderItem={(proj, index, handle) => (
              <div className="relative rounded-lg border border-border bg-card p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {handle}
                    <span className="text-sm font-medium text-muted-foreground">Project #{index + 1}</span>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeProject(proj.id)} className="h-8 w-8 text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Project Name</Label>
                    <Input value={proj.name} onChange={(e) => updateProject(proj.id, "name", e.target.value)} className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>URL (optional)</Label>
                    <Input value={proj.url} onChange={(e) => updateProject(proj.id, "url", e.target.value)} placeholder="e.g. github.com/..." className={inputClass} />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label>Technologies</Label>
                    <Input value={proj.technologies} onChange={(e) => updateProject(proj.id, "technologies", e.target.value)} placeholder="e.g. React, Node.js, PostgreSQL" className={inputClass} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={proj.description}
                    onChange={(e) => updateProject(proj.id, "description", e.target.value)}
                    className={`${inputClass} min-h-[80px]`}
                    placeholder="Describe the project and your role"
                  />
                </div>
              </div>
            )}
          />
          {data.projects.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">No projects added yet. Click "Add Project" to begin.</p>
          )}
        </div>
      </section>

      <Separator className="bg-border" />

      {/* Certifications */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Certifications</h3>
          </div>
          <Button variant="outline" size="sm" onClick={addCertification} className="gap-1">
            <Plus className="h-4 w-4" /> Add Certification
          </Button>
        </div>
        <div className="space-y-6">
          <SortableList
            items={data.certifications}
            onReorder={(certifications) => onChange({ ...data, certifications })}
            renderItem={(cert, index, handle) => (
              <div className="relative rounded-lg border border-border bg-card p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {handle}
                    <span className="text-sm font-medium text-muted-foreground">Certification #{index + 1}</span>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeCertification(cert.id)} className="h-8 w-8 text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2 col-span-2">
                    <Label>Certification Name</Label>
                    <Input value={cert.name} onChange={(e) => updateCertification(cert.id, "name", e.target.value)} placeholder="e.g. AWS Solutions Architect" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>Issuing Organization</Label>
                    <Input value={cert.issuer} onChange={(e) => updateCertification(cert.id, "issuer", e.target.value)} placeholder="e.g. Amazon Web Services" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>Date Earned</Label>
                    <Input value={cert.date} onChange={(e) => updateCertification(cert.id, "date", e.target.value)} placeholder="e.g. 2023" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>Credential ID (optional)</Label>
                    <Input value={cert.credentialId} onChange={(e) => updateCertification(cert.id, "credentialId", e.target.value)} placeholder="e.g. ABC-12345" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>URL (optional)</Label>
                    <Input value={cert.url} onChange={(e) => updateCertification(cert.id, "url", e.target.value)} placeholder="e.g. credential verification link" className={inputClass} />
                  </div>
                </div>
              </div>
            )}
          />
          {data.certifications.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">No certifications added yet. Click "Add Certification" to begin.</p>
          )}
        </div>
      </section>

      <Separator className="bg-border" />

      {/* References */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Professional References</h3>
          </div>
          <Button variant="outline" size="sm" onClick={addReference} className="gap-1">
            <Plus className="h-4 w-4" /> Add Reference
          </Button>
        </div>
        <div className="space-y-6">
          <SortableList
            items={data.references}
            onReorder={(references) => onChange({ ...data, references })}
            renderItem={(ref, index, handle) => (
              <div className="relative rounded-lg border border-border bg-card p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {handle}
                    <span className="text-sm font-medium text-muted-foreground">Reference #{index + 1}</span>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeReference(ref.id)} className="h-8 w-8 text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input value={ref.name} onChange={(e) => updateReference(ref.id, "name", e.target.value)} placeholder="e.g. John Smith" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>Job Title</Label>
                    <Input value={ref.title} onChange={(e) => updateReference(ref.id, "title", e.target.value)} placeholder="e.g. Engineering Manager" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>Company</Label>
                    <Input value={ref.company} onChange={(e) => updateReference(ref.id, "company", e.target.value)} placeholder="e.g. TechVision Inc." className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>Relationship</Label>
                    <Input value={ref.relationship} onChange={(e) => updateReference(ref.id, "relationship", e.target.value)} placeholder="e.g. Direct Manager" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input type="email" value={ref.email} onChange={(e) => updateReference(ref.id, "email", e.target.value)} placeholder="e.g. john@example.com" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone</Label>
                    <Input value={ref.phone} onChange={(e) => updateReference(ref.id, "phone", e.target.value)} placeholder="e.g. +1 (555) 123-4567" className={inputClass} />
                  </div>
                </div>
              </div>
            )}
          />
          {data.references.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">No references added yet. Click "Add Reference" to begin.</p>
          )}
        </div>
      </section>
    </div>
  );
};
