import { useState } from "react";
import { ResumeData, ResumeCustomization, TemplateId, defaultResumeData, defaultCustomization, templateNames } from "@/types/resume";
import { ResumeRenderer } from "@/components/resume/ResumeRenderer";
import { ResumeEditor } from "@/components/resume/ResumeEditor";
import { CustomizationPanel } from "@/components/resume/CustomizationPanel";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, ChevronDown, Check } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const templates: TemplateId[] = ["classic", "modern", "creative", "minimal", "executive", "professional", "elegant", "tech", "bold", "compact", "artistic", "academic", "gradient", "retro", "nordic", "infographic"];

const Builder = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialTemplate = (searchParams.get("template") as TemplateId) || "classic";
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateId>(initialTemplate);
  const [resumeData, setResumeData] = useState<ResumeData>(defaultResumeData);
  const [customization, setCustomization] = useState<ResumeCustomization>(defaultCustomization);

  const exportToPDF = async () => {
    const element = document.getElementById("resume-preview");
    if (!element) return;

    const canvas = await html2canvas(element, { scale: 2 });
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

    pdf.save(`${resumeData.personal.name || "Resume"}.pdf`);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Button variant="ghost" onClick={() => navigate("/")} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Templates
          </Button>
          
          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2 min-w-[160px] justify-between">
                  <span>Template: {templateNames[selectedTemplate]}</span>
                  <ChevronDown className="h-4 w-4 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[200px]">
                {templates.map((t) => (
                  <DropdownMenuItem
                    key={t}
                    onClick={() => setSelectedTemplate(t)}
                    className="flex items-center justify-between cursor-pointer"
                  >
                    <span>{templateNames[t]}</span>
                    {selectedTemplate === t && <Check className="h-4 w-4 text-primary" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button onClick={exportToPDF} className="gap-2 bg-gradient-primary">
              <Download className="h-4 w-4" />
              Export PDF
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-6">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-form-section rounded-lg p-6 shadow-card h-[calc(100vh-120px)] overflow-y-auto">
            <h2 className="text-xl font-semibold text-foreground mb-6">Resume Editor</h2>
            <CustomizationPanel customization={customization} onChange={setCustomization} />
            <Separator className="bg-border my-6" />
            <ResumeEditor data={resumeData} onChange={setResumeData} />
          </div>

          <div className="bg-preview-bg rounded-lg p-6 shadow-paper overflow-auto h-[calc(100vh-120px)]">
            <div className="flex justify-center">
              <ResumeRenderer
                data={resumeData}
                templateId={selectedTemplate}
                customization={customization}
                className="shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Builder;
