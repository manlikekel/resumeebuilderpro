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
    const source = document.getElementById("resume-preview");
    if (!source) return;
    setBusy(true);
    toast.loading("Generating PDF...", { id: "pdf" });

    // Match the print CSS exactly: constrain to a single A4 page (210x297mm ≈
    // 794x1123px @96dpi) with overflow hidden and no transforms. This guarantees
    // the exported PDF and the browser print preview render identically.
    const A4_W_PX = 794;
    const A4_H_PX = 1123;

    const holder = document.createElement("div");
    holder.style.position = "fixed";
    holder.style.left = "-10000px";
    holder.style.top = "0";
    holder.style.width = `${A4_W_PX}px`;
    holder.style.height = `${A4_H_PX}px`;
    holder.style.background = "#ffffff";
    holder.style.overflow = "hidden";
    holder.style.zIndex = "-1";

    const clone = source.cloneNode(true) as HTMLElement;
    clone.style.transform = "none";
    clone.style.boxShadow = "none";
    clone.style.width = `${A4_W_PX}px`;
    clone.style.height = `${A4_H_PX}px`;
    clone.style.overflow = "hidden";
    clone.style.background = "#ffffff";
    Array.from(clone.children).forEach((c) => {
      const el = c as HTMLElement;
      el.style.transform = "none";
      el.style.boxShadow = "none";
      el.style.width = `${A4_W_PX}px`;
      el.style.height = `${A4_H_PX}px`;
      el.style.overflow = "hidden";
    });

    holder.appendChild(clone);
    document.body.appendChild(holder);

    try {
      await (document as any).fonts?.ready;
      await new Promise((r) => setTimeout(r, 50));

      const canvas = await html2canvas(clone, {
        scale: 2,
        backgroundColor: "#ffffff",
        useCORS: true,
        windowWidth: A4_W_PX,
        windowHeight: A4_H_PX,
        width: A4_W_PX,
        height: A4_H_PX,
      });

      const A4_W = 210;
      const A4_H = 297;
      const pdf = new jsPDF("portrait", "mm", "a4");
      const imgData = canvas.toDataURL("image/png");
      pdf.addImage(imgData, "PNG", 0, 0, A4_W, A4_H, undefined, "FAST");

      pdf.save(`${data.personal.name || "Resume"}.pdf`);
      toast.success("PDF exported", { id: "pdf" });
    } catch (e) {
      console.error(e);
      toast.error("Failed to export PDF", { id: "pdf" });
    } finally {
      document.body.removeChild(holder);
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
