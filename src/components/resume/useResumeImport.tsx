import { useRef, useState } from "react";
import { toast } from "sonner";
import { ResumeData, isEmptyResume } from "@/types/resume";
import { parseResumeFile } from "@/lib/ai";
import { normalizeResume } from "@/lib/normalizeResume";

const toBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(new Error("That file couldn't be opened."));
    reader.readAsDataURL(file);
  });

const readWithAi = async (file: File): Promise<ResumeData> => {
  if (/\.pdf$/i.test(file.name)) return normalizeResume(await parseResumeFile({ pdfBase64: await toBase64(file) }));
  const mammoth = (await import("mammoth")).default;
  const { value } = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
  return normalizeResume(await parseResumeFile({ text: value }));
};

/** What to show after an import: something to check, or a file that couldn't be read on the device. */
export interface ImportNotice { kind: "check" | "unreadable"; message: string }

/** One hidden file input shared by every "Import" button. Files are read on the device; AI only runs when asked for. */
export const useResumeImport = (onImported: (data: ResumeData) => void) => {
  const input = useRef<HTMLInputElement>(null);
  const file = useRef<File | null>(null);
  const [importing, setImporting] = useState(false);
  const [notice, setNotice] = useState<ImportNotice | null>(null);

  const run = async (read: (f: File) => Promise<ResumeData>, withAi: boolean) => {
    if (!file.current) return;
    setImporting(true);
    const id = toast.loading(withAi ? "Reading it with AI..." : "Reading your resume...");
    try {
      const data = await read(file.current);
      if (isEmptyResume(data)) throw new Error("No resume details were found in that file.");
      onImported(data);
      toast.success("Resume imported", { id });
      setNotice(withAi ? null : { kind: "check", message: "Check every section, especially job titles, dates and bullet points." + (data.custom.some((c) => c.title === "Other details") ? " Lines that didn't fit anywhere are under \"Other details\"." : "") });
    } catch (e) {
      const message = e instanceof Error ? e.message : "The import didn't work.";
      toast.error(message, { id });
      if (!withAi) setNotice({ kind: "unreadable", message });
    } finally { setImporting(false); }
  };

  const pick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0];
    e.target.value = "";
    if (!picked) return;
    const ext = picked.name.toLowerCase().split(".").pop();
    if (ext === "doc") return void toast.error("Old .doc files aren't supported. Please save it as .docx or PDF.");
    if (ext !== "pdf" && ext !== "docx") return void toast.error("Please choose a PDF or Word (.docx) file.");
    if (picked.size > 10 * 1024 * 1024) return void toast.error("That file is over 10 MB.");
    file.current = picked;
    setNotice(null);
    void run(async (f) => (await import("@/lib/import")).importResume(f), false);
  };

  return {
    importing,
    notice,
    dismissNotice: () => setNotice(null),
    openImport: () => input.current?.click(),
    retryWithAi: () => void run(readWithAi, true),
    importInput: <input ref={input} type="file" accept=".pdf,.docx" onChange={pick} className="hidden" aria-label="Import resume file" />,
  };
};
