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

/** One hidden file input shared by every "Import" button. */
export const useResumeImport = (onImported: (data: ResumeData) => void) => {
  const input = useRef<HTMLInputElement>(null);
  const [importing, setImporting] = useState(false);

  const handle = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const ext = file.name.toLowerCase().split(".").pop();
    if (ext === "doc") return void toast.error("Old .doc files aren't supported. Please save it as .docx or PDF.");
    if (ext !== "pdf" && ext !== "docx") return void toast.error("Please choose a PDF or Word (.docx) file.");
    if (file.size > 10 * 1024 * 1024) return void toast.error("That file is over 10 MB.");

    setImporting(true);
    const id = toast.loading("Reading your resume...");
    try {
      let parsed: unknown;
      if (ext === "pdf") parsed = await parseResumeFile({ pdfBase64: await toBase64(file) });
      else {
        const mammoth = (await import("mammoth")).default;
        const { value } = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
        if (!value.trim()) throw new Error("There was no text to read in that document.");
        parsed = await parseResumeFile({ text: value });
      }
      const data = normalizeResume(parsed);
      if (isEmptyResume(data)) throw new Error("No resume details were found in that file.");
      onImported(data);
      toast.success("Resume imported", { id, description: "Check every detail before you use it. You can undo this." });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "The import didn't work", { id });
    } finally { setImporting(false); }
  };

  return {
    importing,
    openImport: () => input.current?.click(),
    importInput: <input ref={input} type="file" accept=".pdf,.docx" onChange={handle} className="hidden" aria-label="Import resume file" />,
  };
};
