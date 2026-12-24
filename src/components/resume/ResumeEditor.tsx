import { ReactNode, useId, useRef, useState } from "react";
import { ResumeData } from "@/types/resume";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  Award, BadgeCheck, ListPlus, Briefcase, Camera, FolderOpen, GraduationCap, Languages as LanguagesIcon,
  LucideIcon, Plus, Trash2, User, Users, Zap,
} from "lucide-react";
import { toast } from "sonner";
import { SortableList } from "./SortableList";
import { AiSuggest } from "./AiSuggest";
import { rewriteBullets, writeSummary } from "@/lib/ai";
import { resumeToPlainText } from "@/lib/resumeText";
import { compressPhoto } from "@/lib/photo";
import { newId } from "@/lib/id";

interface Props {
  data: ResumeData;
  onChange: (update: (d: ResumeData) => ResumeData, separate?: boolean) => void;
}

type ListKey = Exclude<keyof ResumeData, "personal">;
type Item<K extends ListKey> = ResumeData[K][number];

interface FieldDef { key: string; label: string; placeholder?: string; wide?: boolean; type?: string; multiline?: boolean; options?: string[] }

const inputClass = "bg-form-input border-input";
const selectClass = "h-10 w-full rounded-md border border-input bg-form-input px-3 text-sm text-foreground";

const Field = ({ def, value, onChange, disabled }: { def: FieldDef; value: string; onChange: (v: string) => void; disabled?: boolean }) => {
  const id = useId();
  return (
    <div className={`space-y-1.5 min-w-0 ${def.wide || def.multiline ? "sm:col-span-2" : ""}`}>
      <Label htmlFor={id}>{def.label}</Label>
      {def.multiline ? (
        <Textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} placeholder={def.placeholder} className={`${inputClass} min-h-[110px]`} />
      ) : def.options ? (
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={selectClass}>
          <option value="">Not stated</option>
          {[...new Set([...def.options, ...(value ? [value] : [])])].map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <Input id={id} type={def.type ?? "text"} value={value} onChange={(e) => onChange(e.target.value)} placeholder={def.placeholder} disabled={disabled} className={inputClass} />
      )}
    </div>
  );
};

const PERSONAL: FieldDef[] = [
  { key: "name", label: "Full name" },
  { key: "title", label: "Professional title", placeholder: "e.g. Licensed Aircraft Engineer" },
  { key: "email", label: "Email", type: "email" },
  { key: "phone", label: "Phone", type: "tel" },
  { key: "location", label: "Location", placeholder: "e.g. Abuja, Nigeria" },
  { key: "linkedin", label: "LinkedIn", placeholder: "linkedin.com/in/yourname" },
  { key: "website", label: "Website", placeholder: "yourname.com" },
];

const EXPERIENCE: FieldDef[] = [
  { key: "position", label: "Job title" },
  { key: "company", label: "Company" },
  { key: "startDate", label: "Start date", placeholder: "e.g. Jan 2021" },
  { key: "endDate", label: "End date", placeholder: "e.g. Dec 2023" },
];

const LISTS = {
  licences: {
    title: "Licences & Ratings", one: "licence", icon: BadgeCheck,
    blank: { name: "", authority: "", number: "", ratings: "", expiry: "" },
    fields: [
      { key: "name", label: "Licence", placeholder: "e.g. Aircraft Maintenance Engineer's Licence", wide: true },
      { key: "authority", label: "Issued by", placeholder: "e.g. NCAA" },
      { key: "number", label: "Licence number (optional)" },
      { key: "ratings", label: "Ratings or categories", placeholder: "e.g. B1, CRJ-200, Embraer 170/190", wide: true },
      { key: "expiry", label: "Valid to (optional)", placeholder: "e.g. Aug 2028" },
    ],
  },
  education: {
    title: "Education", one: "education", icon: GraduationCap,
    blank: { school: "", degree: "", field: "", startDate: "", endDate: "", gpa: "" },
    fields: [
      { key: "school", label: "School or university", wide: true },
      { key: "degree", label: "Degree", placeholder: "e.g. Bachelor of Science" },
      { key: "field", label: "Field of study", placeholder: "e.g. Computer Science" },
      { key: "startDate", label: "Start date", placeholder: "e.g. 2014" },
      { key: "endDate", label: "End date", placeholder: "e.g. 2018" },
      { key: "gpa", label: "GPA (optional)", placeholder: "e.g. 3.8" },
    ],
  },
  projects: {
    title: "Projects", one: "project", icon: FolderOpen,
    blank: { name: "", description: "", url: "", technologies: "" },
    fields: [
      { key: "name", label: "Project name" },
      { key: "url", label: "Link (optional)" },
      { key: "technologies", label: "Tools used", placeholder: "e.g. React, Python", wide: true },
      { key: "description", label: "Description", multiline: true },
    ],
  },
  certifications: {
    title: "Certifications", one: "certification", icon: Award,
    blank: { name: "", issuer: "", date: "", credentialId: "", url: "" },
    fields: [
      { key: "name", label: "Certification", wide: true },
      { key: "issuer", label: "Issued by" },
      { key: "date", label: "Date earned", placeholder: "e.g. 2023" },
      { key: "credentialId", label: "Credential number (optional)" },
      { key: "url", label: "Link (optional)" },
    ],
  },
  languages: {
    title: "Languages", one: "language", icon: LanguagesIcon,
    blank: { name: "", level: "" },
    fields: [
      { key: "name", label: "Language", placeholder: "e.g. English" },
      { key: "level", label: "Level", options: ["Native", "Fluent", "Professional", "Intermediate", "Basic"] },
    ],
  },
  custom: {
    title: "Your own sections", one: "section", icon: ListPlus,
    blank: { title: "", text: "" },
    fields: [
      { key: "title", label: "Heading", placeholder: "e.g. Volunteering, Awards, National service", wide: true },
      { key: "text", label: "Content (one point per line)", multiline: true, placeholder: "• Start each line with • for a bullet point" },
    ],
  },
  references: {
    title: "References", one: "reference", icon: Users,
    blank: { name: "", title: "", company: "", email: "", phone: "", relationship: "" },
    fields: [
      { key: "name", label: "Full name" },
      { key: "title", label: "Job title" },
      { key: "company", label: "Company" },
      { key: "relationship", label: "Relationship", placeholder: "e.g. Direct manager" },
      { key: "email", label: "Email", type: "email" },
      { key: "phone", label: "Phone", type: "tel" },
    ],
  },
} satisfies Partial<Record<ListKey, { title: string; one: string; icon: LucideIcon; blank: object; fields: FieldDef[] }>>;

const Section = ({ value, icon: Icon, title, count, children }: { value: string; icon: LucideIcon; title: string; count?: number; children: ReactNode }) => (
  <AccordionItem value={value} className="border-b border-border last:border-b-0 px-4 sm:px-5">
    <AccordionTrigger className="hover:no-underline py-4">
      <span className="flex items-center gap-3 text-[15px] font-semibold">
        <Icon className="h-4 w-4 text-muted-foreground" /> {title}
        {!!count && <span className="text-sm font-normal tabular-nums text-muted-foreground">{count}</span>}
      </span>
    </AccordionTrigger>
    <AccordionContent className="pt-1 pb-6 px-0.5">{children}</AccordionContent>
  </AccordionItem>
);

export const ResumeEditor = ({ data, onChange }: Props) => {
  const photoInput = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState<string[]>(["personal", "experience"]);

  const setPersonal = (key: string, value: string) => onChange((d) => ({ ...d, personal: { ...d.personal, [key]: value } }));
  const setItem = <K extends ListKey>(list: K, id: string, patch: Partial<Item<K>>) =>
    onChange((d) => ({ ...d, [list]: (d[list] as Item<K>[]).map((x) => (x.id === id ? { ...x, ...patch } : x)) }));
  const add = (list: ListKey, blank: object) => onChange((d) => ({ ...d, [list]: [...d[list], { id: newId(), ...blank }] }), true);
  const remove = (list: ListKey, id: string) =>
    onChange((d) => ({ ...d, [list]: (d[list] as { id: string }[]).filter((x) => x.id !== id) }), true);
  const reorder = (list: ListKey, items: unknown[]) => onChange((d) => ({ ...d, [list]: items }), true);

  const pickPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const photo = await compressPhoto(file);
      onChange((d) => ({ ...d, personal: { ...d.personal, photo } }), true);
    } catch (err) { toast.error((err as Error).message); }
  };

  const card = (list: ListKey, id: string, label: string, handle: ReactNode, body: ReactNode) => (
    <div className="rounded-md border border-border bg-form-section p-3 sm:p-4 mb-3">
      <div className="flex items-center justify-between mb-3 gap-2">
        <div className="flex items-center gap-2 min-w-0">{handle}<span className="text-sm font-semibold truncate">{label}</span></div>
        <Button type="button" variant="ghost" size="icon" onClick={() => remove(list, id)} aria-label={`Remove ${label}`} className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive">
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
      {body}
    </div>
  );

  const addButton = (list: ListKey, one: string, blank: object) => (
    <Button type="button" variant="outline" size="sm" onClick={() => add(list, blank)} className="gap-1.5 w-full">
      <Plus className="h-4 w-4" /> Add {one}
    </Button>
  );

  const listSection = (list: keyof typeof LISTS) => {
    const cfg = LISTS[list];
    const items = data[list] as unknown as (Record<string, string> & { id: string })[];
    return (
      <Section key={list} value={list} icon={cfg.icon} title={cfg.title} count={items.length}>
        <SortableList
          items={items}
          onReorder={(x) => reorder(list, x)}
          renderItem={(item, i, handle) =>
            card(list, item.id, item.name || item.school || item.title || `${cfg.one[0].toUpperCase()}${cfg.one.slice(1)} ${i + 1}`, handle, (
              <div className="grid sm:grid-cols-2 gap-3">
                {(cfg.fields as FieldDef[]).map((f) => (
                  <Field key={f.key} def={f} value={item[f.key] ?? ""} onChange={(v) => setItem(list, item.id, { [f.key]: v })} />
                ))}
              </div>
            ))
          }
        />
        {addButton(list, cfg.one, cfg.blank)}
      </Section>
    );
  };

  return (
    <Accordion type="multiple" value={open} onValueChange={setOpen} className="rounded-lg border border-border bg-card">
      <Section value="personal" icon={User} title="Personal details">
        <div className="flex items-center gap-4 mb-4">
          <button
            type="button"
            onClick={() => photoInput.current?.click()}
            aria-label={data.personal.photo ? "Change photo" : "Add photo"}
            className="w-16 h-16 shrink-0 rounded-full overflow-hidden border-2 border-dashed border-border bg-muted flex items-center justify-center hover:border-primary transition-colors"
          >
            {data.personal.photo ? <img src={data.personal.photo} alt="" className="w-full h-full object-cover" /> : <Camera className="h-5 w-5 text-muted-foreground" />}
          </button>
          <div className="text-sm">
            {data.personal.photo ? (
              <Button type="button" variant="ghost" size="sm" onClick={() => onChange((d) => ({ ...d, personal: { ...d.personal, photo: undefined } }), true)}>Remove photo</Button>
            ) : (
              <p className="text-muted-foreground">Photo is optional. Leave it out for jobs in the UK, US or Canada.</p>
            )}
          </div>
          <input ref={photoInput} type="file" accept="image/*" onChange={pickPhoto} className="hidden" aria-label="Photo file" />
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {PERSONAL.map((f) => (
            <Field key={f.key} def={f} value={(data.personal as unknown as Record<string, string>)[f.key] ?? ""} onChange={(v) => setPersonal(f.key, v)} />
          ))}
          <Field def={{ key: "summary", label: "Professional summary", multiline: true, placeholder: "Two or three sentences on who you are and what you do best" }} value={data.personal.summary} onChange={(v) => setPersonal("summary", v)} />
        </div>
        <div className="mt-3">
          <AiSuggest
            label={data.personal.summary ? "Improve with AI" : "Write with AI"}
            disabled={!data.personal.summary.trim() && !data.experience.some((e) => e.position)}
            disabledHint="Add a job first"
            run={() => writeSummary(resumeToPlainText(data, { forAI: true }))}
            onApply={(summary) => onChange((d) => ({ ...d, personal: { ...d.personal, summary } }), true)}
          />
        </div>
      </Section>

      <Section value="experience" icon={Briefcase} title="Experience" count={data.experience.length}>
        <SortableList
          items={data.experience}
          onReorder={(x) => reorder("experience", x)}
          renderItem={(exp, i, handle) =>
            card("experience", exp.id, [exp.position, exp.company].filter(Boolean).join(", ") || `Job ${i + 1}`, handle, (
              <div className="space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  {EXPERIENCE.map((f) => (
                    <Field
                      key={f.key} def={f} disabled={f.key === "endDate" && exp.current}
                      value={f.key === "endDate" && exp.current ? "Present" : (exp as unknown as Record<string, string>)[f.key]}
                      onChange={(v) => setItem("experience", exp.id, { [f.key]: v })}
                    />
                  ))}
                </div>
                <label className="flex items-center gap-2 text-sm cursor-pointer w-fit">
                  <Checkbox checked={exp.current} onCheckedChange={(c) => setItem("experience", exp.id, { current: c === true })} /> I work here now
                </label>
                <Field
                  def={{ key: "description", label: "What you did (one point per line)", multiline: true, placeholder: "• Start each line with • for a bullet point" }}
                  value={exp.description}
                  onChange={(v) => setItem("experience", exp.id, { description: v })}
                />
                <AiSuggest
                  label="Improve with AI"
                  disabled={!exp.description.trim()}
                  disabledHint="Add rough notes first"
                  run={() => rewriteBullets({ position: exp.position, company: exp.company, text: exp.description })}
                  onApply={(description) => onChange((d) => ({ ...d, experience: d.experience.map((e) => (e.id === exp.id ? { ...e, description } : e)) }), true)}
                />
              </div>
            ))
          }
        />
        {addButton("experience", "job", { company: "", position: "", startDate: "", endDate: "", current: false, description: "" })}
      </Section>

      {listSection("licences")}
      {listSection("education")}

      <Section value="skills" icon={Zap} title="Skills" count={data.skills.length}>
        <SortableList
          items={data.skills}
          onReorder={(x) => reorder("skills", x)}
          renderItem={(skill, _i, handle) => (
            <div className="flex items-center gap-1.5 mb-2">
              {handle}
              <div className="flex-1 min-w-0 grid grid-cols-[1fr_auto] sm:grid-cols-[1.4fr_1fr_auto] gap-1.5">
                <Input value={skill.name} onChange={(e) => setItem("skills", skill.id, { name: e.target.value })} placeholder="Skill" aria-label="Skill" className={inputClass} />
                <Input value={skill.category} onChange={(e) => setItem("skills", skill.id, { category: e.target.value })} placeholder="Group (optional)" aria-label="Skill group" className={`${inputClass} hidden sm:block`} />
                <select
                  value={skill.level} aria-label="Skill level"
                  onChange={(e) => setItem("skills", skill.id, { level: Number(e.target.value) })}
                  className="h-10 rounded-md border border-input bg-form-input px-2 text-sm text-foreground"
                >
                  {["Basic", "Fair", "Good", "Strong", "Expert"].map((l, n) => <option key={l} value={n + 1}>{l}</option>)}
                </select>
              </div>
              <Button type="button" variant="ghost" size="icon" onClick={() => remove("skills", skill.id)} aria-label={`Remove ${skill.name || "skill"}`} className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          )}
        />
        {addButton("skills", "skill", { name: "", level: 3, category: "" })}
      </Section>

      {listSection("projects")}
      {listSection("certifications")}
      {listSection("languages")}
      {listSection("custom")}
      {listSection("references")}
    </Accordion>
  );
};
