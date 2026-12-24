import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Download, FileText, FileType, Loader2, Printer, FileDown } from "lucide-react";
import { ResumeCustomization, ResumeData } from "@/types/resume";
import { visibleData } from "@/lib/sections";
import { resumeToPlainText } from "@/lib/resumeText";
import { exportPdf } from "@/lib/exportResume";
import { safeFilename } from "@/lib/filename";
import { toast } from "sonner";

export const warnMissing = (missing: string[]) => {
  if (missing.length) {
    toast.warning(`The PDF can't show: ${missing.slice(0, 8).join(" ")}`, {
      description: "Use Print, then \"Save as PDF\", to include these characters.",
      duration: 10000,
    });
  }
};

export const ExportMenu = ({ data: all, customization }: { data: ResumeData; customization: ResumeCustomization }) => {
  const { order, paper, onePage, hidden } = customization;
  const data = visibleData(all, hidden);
  const [busy, setBusy] = useState(false);
  const name = data.personal.name || "Resume";

  const run = async (label: string, job: () => Promise<void>) => {
    setBusy(true);
    const id = toast.loading(`Preparing ${label}...`);
    try {
      await job();
      toast.success(`${label} downloaded`, { id });
    } catch (e) {
      console.error(e);
      toast.error(`Couldn't create the ${label}`, { id, description: "Please try again, or use Print and choose \"Save as PDF\"." });
    } finally { setBusy(false); }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="sm" className="gap-2" disabled={busy}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />} Export
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuItem onClick={() => run("PDF", async () => warnMissing(await exportPdf(name, { paper, onePage })))} className="gap-2">
          <FileDown className="h-4 w-4" /> PDF
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => run("Word file", async () => (await import("@/lib/resumeDocx")).exportResumeToDocx(data, { order, paper }))} className="gap-2">
          <FileType className="h-4 w-4" /> Word (.docx)
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => run("Text file", async () => {
            const { saveAs } = await import("file-saver");
            saveAs(new Blob([resumeToPlainText(data, { order })], { type: "text/plain;charset=utf-8" }), `${safeFilename(name)}.txt`);
          })}
          className="gap-2"
        >
          <FileText className="h-4 w-4" /> Plain text
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTimeout(() => window.print(), 150)} className="gap-2">
          <Printer className="h-4 w-4" /> Print
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
