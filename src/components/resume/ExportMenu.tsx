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

    // Clone the resume into an off-screen container at true A4 width with no
    // transforms/zoom applied. Rendering the live scaled node causes html2canvas
    // to sample at the wrong DPI and produce garbled/blurry text.
    const holder = document.createElement("div");
    holder.style.position = "fixed";
    holder.style.left = "-10000px";
    holder.style.top = "0";
    holder.style.width = "794px";
    holder.style.background = "#ffffff";
    holder.style.zIndex = "-1";
    const clone = source.cloneNode(true) as HTMLElement;
    clone.style.transform = "none";
    clone.style.width = "794px";
    const inner = clone.firstElementChild as HTMLElement | null;
    if (inner) {
      inner.style.transform = "none";
      inner.style.width = "794px";
    }
    holder.appendChild(clone);
    document.body.appendChild(holder);

    try {
      await (document as any).fonts?.ready;
      await new Promise((r) => setTimeout(r, 50));

      const canvas = await html2canvas(clone, {
        scale: 2,
        backgroundColor: "#ffffff",
        useCORS: true,
        windowWidth: 794,
        width: 794,
        height: clone.scrollHeight,
      });

      // A4 in mm
      const A4_W = 210;
      const A4_H = 297;
      const MARGIN = 0; // templates already include their own A4 padding
      const contentW = A4_W - MARGIN * 2;
      const contentH = A4_H - MARGIN * 2;

      const pdf = new jsPDF("portrait", "mm", "a4");
      // px per mm at the captured resolution
      const pxPerMm = canvas.width / contentW;
      const pageHeightPx = Math.floor(contentH * pxPerMm);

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
        pdf.addImage(imgData, "PNG", MARGIN, MARGIN, contentW, sliceHeightMm, undefined, "FAST");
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
