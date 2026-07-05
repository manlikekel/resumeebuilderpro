import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Upload, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { ResumeData, defaultResumeData } from "@/types/resume";
import mammoth from "mammoth";

interface Props {
  onImported: (data: ResumeData) => void;
}

const generateId = () => Math.random().toString(36).substring(2, 9);

const fileToBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.split(",")[1] ?? "");
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const normalize = (parsed: any): ResumeData => {
  const p = parsed?.personal ?? {};
  const arr = (v: any) => (Array.isArray(v) ? v : []);
  return {
    personal: {
      name: p.name ?? "",
      title: p.title ?? "",
      email: p.email ?? "",
      phone: p.phone ?? "",
      location: p.location ?? "",
      website: p.website ?? "",
      linkedin: p.linkedin ?? "",
      summary: p.summary ?? "",
      photo: undefined,
    },
    experience: arr(parsed?.experience).map((e: any) => ({
      id: generateId(),
      company: e.company ?? "",
      position: e.position ?? "",
      startDate: e.startDate ?? "",
      endDate: e.endDate ?? "",
      current: !!e.current,
      description: e.description ?? "",
    })),
    education: arr(parsed?.education).map((e: any) => ({
      id: generateId(),
      school: e.school ?? "",
      degree: e.degree ?? "",
      field: e.field ?? "",
      startDate: e.startDate ?? "",
      endDate: e.endDate ?? "",
      gpa: e.gpa ?? "",
    })),
    skills: arr(parsed?.skills).map((s: any) => ({
      id: generateId(),
      name: s.name ?? "",
      level: Math.min(5, Math.max(1, Number(s.level) || 3)),
      category: s.category ?? "General",
    })),
    projects: arr(parsed?.projects).map((pr: any) => ({
      id: generateId(),
      name: pr.name ?? "",
      description: pr.description ?? "",
      url: pr.url ?? "",
      technologies: pr.technologies ?? "",
    })),
    certifications: arr(parsed?.certifications).map((c: any) => ({
      id: generateId(),
      name: c.name ?? "",
      issuer: c.issuer ?? "",
      date: c.date ?? "",
      credentialId: c.credentialId ?? "",
      url: c.url ?? "",
    })),
    references: arr(parsed?.references).map((r: any) => ({
      id: generateId(),
      name: r.name ?? "",
      title: r.title ?? "",
      company: r.company ?? "",
      email: r.email ?? "",
      phone: r.phone ?? "",
      relationship: r.relationship ?? "",
    })),
  };
};

export const ImportResumeButton = ({ onImported }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (inputRef.current) inputRef.current.value = "";
    if (!file) return;

    const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    const isDocx =
      file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      file.name.toLowerCase().endsWith(".docx");
    const isDoc = file.name.toLowerCase().endsWith(".doc") && !isDocx;

    if (isDoc) {
      toast.error("Legacy .doc files aren't supported. Please save as .docx or PDF.");
      return;
    }
    if (!isPdf && !isDocx) {
      toast.error("Please upload a PDF or DOCX file.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File too large (max 10MB).");
      return;
    }

    setLoading(true);
    toast.loading("AI is reading your resume...", { id: "import" });

    try {
      let payload: any;
      if (isPdf) {
        const b64 = await fileToBase64(file);
        payload = { pdfBase64: b64, mimeType: "application/pdf", filename: file.name };
      } else {
        const buffer = await file.arrayBuffer();
        const { value } = await mammoth.extractRawText({ arrayBuffer: buffer });
        if (!value?.trim()) {
          throw new Error("Could not read text from this document.");
        }
        payload = { text: value };
      }

      const { data, error } = await supabase.functions.invoke("parse-resume", {
        body: payload,
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      const merged = normalize(data.resume ?? {});
      // Keep default arrays if AI returned nothing at all
      const anyContent =
        merged.personal.name ||
        merged.experience.length ||
        merged.education.length ||
        merged.skills.length;
      if (!anyContent) throw new Error("Couldn't extract resume data. Try another file.");

      onImported({
        ...defaultResumeData,
        ...merged,
      });
      toast.success("Resume imported! Review and edit as needed.", { id: "import" });
    } catch (err: any) {
      console.error("Import failed:", err);
      toast.error(err?.message ?? "Failed to import resume", { id: "import" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={handleFile}
        className="hidden"
      />
      <Button
        variant="outline"
        size="sm"
        className="gap-2"
        onClick={() => inputRef.current?.click()}
        disabled={loading}
      >
        {loading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Sparkles className="h-3.5 w-3.5 text-primary" />
        )}
        {loading ? "Importing..." : "Import Resume"}
      </Button>
    </>
  );
};
