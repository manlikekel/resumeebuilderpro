import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Download, FileText, FileType, FileImage, Loader2 } from "lucide-react";
import { ResumeData } from "@/types/resume";
import { resumeToPlainText } from "@/lib/resumeText";
import { exportResumeToDocx } from "@/lib/resumeDocx";
import { saveAs } from "file-saver";
import { toast } from "sonner";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

interface Props {
  data: ResumeData;
}

export const ExportMenu = ({ data }: Props) => {
  const [busy, setBusy] = useState(false);

  const exportPDF = async () => {
    const element = document.getElementById("resume-preview");
    if (!element) return;
    setBusy(true);
    toast.loading("Generating PDF...", { id: "pdf" });

    const inner = element.firstElementChild as HTMLElement | null;
    const prevTransform = inner?.style.transform;
    if (inner) inner.style.transform = "none";

    try {
      const canvas = await html2canvas(element, { scale: 2, backgroundColor: "#ffffff" });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("portrait", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfPageHeight = pdf.internal.pageSize.getHeight();
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;
      pdf.addImage(imgData, "PNG", 0, position, pdfWidth, imgHeight);
      heightLeft -= pdfPageHeight;
      while (heightLeft > 0) {
        position -= pdfPageHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, pdfWidth, imgHeight);
        heightLeft -= pdfPageHeight;
      }
      pdf.save(`${data.personal.name || "Resume"}.pdf`);
      toast.success("PDF exported", { id: "pdf" });
    } catch {
      toast.error("Failed to export PDF", { id: "pdf" });
    } finally {
      if (inner) inner.style.transform = prevTransform || "";
      setBusy(false);
    }
  };

  const exportDocx = async () => {
    setBusy(true);
    toast.loading("Generating DOCX...", { id: "docx" });
    try {
      await exportResumeToDocx(data);
      toast.success("DOCX exported", { id: "docx" });
    } catch {
      toast.error("Failed to export DOCX", { id: "docx" });
    } finally { setBusy(false); }
  };

  const exportTxt = () => {
    const txt = resumeToPlainText(data);
    saveAs(new Blob([txt], { type: "text/plain;charset=utf-8" }), `${data.personal.name || "Resume"}-ATS.txt`);
    toast.success("ATS-friendly text exported");
  };

  const printResume = () => window.print();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="gap-2 bg-gradient-primary" disabled={busy}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
          Export
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuItem onClick={exportPDF} className="gap-2">
          <FileImage className="h-4 w-4" /> PDF (formatted)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={exportDocx} className="gap-2">
          <FileType className="h-4 w-4" /> Word (.docx)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={exportTxt} className="gap-2">
          <FileText className="h-4 w-4" /> Plain text (ATS)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={printResume} className="gap-2">
          <Download className="h-4 w-4" /> Print…
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
