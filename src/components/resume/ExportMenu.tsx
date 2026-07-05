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
import { getPrintMargins } from "@/lib/printSettings";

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

    // A4 dimensions
    const A4_W_MM = 210;
    const A4_H_MM = 297;
    const { x: MARGIN_X_MM, y: MARGIN_Y_MM } = getPrintMargins();
    const contentW_MM = A4_W_MM - MARGIN_X_MM * 2;
    const contentH_MM = A4_H_MM - MARGIN_Y_MM * 2;

    // 96 DPI CSS pixel equivalents
    const PX_PER_MM = 96 / 25.4;
    const contentW_PX = Math.round(contentW_MM * PX_PER_MM);

    // Render the resume off-screen at the exact printable width so html2canvas
    // samples at the correct DPI. Height is natural so it can flow past one page.
    const holder = document.createElement("div");
    holder.style.position = "fixed";
    holder.style.left = "-10000px";
    holder.style.top = "0";
    holder.style.width = `${contentW_PX}px`;
    holder.style.background = "#ffffff";
    holder.style.zIndex = "-1";

    const clone = source.cloneNode(true) as HTMLElement;
    clone.style.transform = "none";
    clone.style.boxShadow = "none";
    clone.style.width = `${contentW_PX}px`;
    clone.style.height = "auto";
    clone.style.maxHeight = "none";
    clone.style.overflow = "visible";
    clone.style.background = "#ffffff";
    Array.from(clone.children).forEach((c) => {
      const el = c as HTMLElement;
      el.style.transform = "none";
      el.style.boxShadow = "none";
      el.style.width = `${contentW_PX}px`;
      el.style.height = "auto";
      el.style.maxHeight = "none";
      el.style.overflow = "visible";
    });

    holder.appendChild(clone);
    document.body.appendChild(holder);

    try {
      await (document as any).fonts?.ready;
      await new Promise((r) => setTimeout(r, 50));

      const naturalHeight = clone.scrollHeight;
      const canvas = await html2canvas(clone, {
        scale: 2,
        backgroundColor: "#ffffff",
        useCORS: true,
        windowWidth: contentW_PX,
        width: contentW_PX,
        height: naturalHeight,
      });

      const pdf = new jsPDF("portrait", "mm", "a4");
      const pxPerMm = canvas.width / contentW_MM;
      const pageHeightPx = Math.floor(contentH_MM * pxPerMm);

      let renderedPx = 0;
      let pageIdx = 0;
      while (renderedPx < canvas.height) {
        const sliceHeightPx = Math.min(pageHeightPx, canvas.height - renderedPx);
        const pageCanvas = document.createElement("canvas");
        pageCanvas.width = canvas.width;
        pageCanvas.height = sliceHeightPx;
        const ctx = pageCanvas.getContext("2d")!;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
        ctx.drawImage(
          canvas,
          0, renderedPx, canvas.width, sliceHeightPx,
          0, 0, canvas.width, sliceHeightPx,
        );
        const imgData = pageCanvas.toDataURL("image/png");
        const sliceHeightMm = sliceHeightPx / pxPerMm;
        if (pageIdx > 0) pdf.addPage();
        pdf.addImage(imgData, "PNG", MARGIN_X_MM, MARGIN_Y_MM, contentW_MM, sliceHeightMm, undefined, "FAST");
        renderedPx += sliceHeightPx;
        pageIdx += 1;
      }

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
