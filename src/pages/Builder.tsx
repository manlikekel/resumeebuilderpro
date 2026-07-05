import { useEffect, useRef, useState } from "react";
import { ResumeData, ResumeCustomization, TemplateId, defaultResumeData, defaultCustomization, templateNames } from "@/types/resume";
import { ResumeRenderer } from "@/components/resume/ResumeRenderer";
import { ResumeEditor } from "@/components/resume/ResumeEditor";
import { CustomizationPanel } from "@/components/resume/CustomizationPanel";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, RotateCcw, ZoomIn, ZoomOut, Check, Cloud, CloudOff } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Separator } from "@/components/ui/separator";
import { ImportResumeButton } from "@/components/resume/ImportResumeButton";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const templates: TemplateId[] = [
  "classic", "modern", "creative", "minimal", "executive", "professional",
  "elegant", "tech", "bold", "compact", "artistic", "academic",
  "gradient", "retro", "nordic", "infographic",
];

const STORAGE_KEY = "resume-builder-state-v1";

interface StoredState {
  data: ResumeData;
  customization: ResumeCustomization;
  template: TemplateId;
}

const loadState = (): Partial<StoredState> | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

const Builder = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initial = loadState();
  const initialTemplate = (searchParams.get("template") as TemplateId) || initial?.template || "classic";

  const [selectedTemplate, setSelectedTemplate] = useState<TemplateId>(initialTemplate);
  const [resumeData, setResumeData] = useState<ResumeData>(initial?.data ?? defaultResumeData);
  const [customization, setCustomization] = useState<ResumeCustomization>(initial?.customization ?? defaultCustomization);
  const [zoom, setZoom] = useState(0.75);
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving">("saved");
  const firstRender = useRef(true);

  // Auto-save (debounced)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setSaveStatus("saving");
    const t = setTimeout(() => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ data: resumeData, customization, template: selectedTemplate }),
        );
        setSaveStatus("saved");
      } catch {
        setSaveStatus("saved");
      }
    }, 500);
    return () => clearTimeout(t);
  }, [resumeData, customization, selectedTemplate]);

  const clearAll = () => {
    setResumeData(defaultResumeData);
    setCustomization(defaultCustomization);
    setSelectedTemplate("classic");
    localStorage.removeItem(STORAGE_KEY);
    toast.success("Resume cleared");
  };

  const exportToPDF = async () => {
    const element = document.getElementById("resume-preview");
    if (!element) return;
    toast.loading("Generating PDF...", { id: "pdf" });

    // Temporarily reset zoom for accurate export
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

      pdf.save(`${resumeData.personal.name || "Resume"}.pdf`);
      toast.success("PDF exported", { id: "pdf" });
    } catch (e) {
      toast.error("Failed to export PDF", { id: "pdf" });
    } finally {
      if (inner) inner.style.transform = prevTransform || "";
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top toolbar */}
      <div className="border-b border-border bg-card sticky top-0 z-20">
        <div className="container mx-auto px-6 py-3 flex flex-wrap gap-4 justify-between items-center">
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => navigate("/")} className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              {saveStatus === "saved" ? (
                <>
                  <Cloud className="h-3.5 w-3.5 text-primary" />
                  <span>Auto-saved</span>
                </>
              ) : (
                <>
                  <CloudOff className="h-3.5 w-3.5 animate-pulse" />
                  <span>Saving...</span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1 mr-2 border border-border rounded-md p-1">
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setZoom((z) => Math.max(0.4, +(z - 0.1).toFixed(2)))}>
                <ZoomOut className="h-3.5 w-3.5" />
              </Button>
              <span className="text-xs w-10 text-center text-muted-foreground">{Math.round(zoom * 100)}%</span>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setZoom((z) => Math.min(1.5, +(z + 0.1).toFixed(2)))}>
                <ZoomIn className="h-3.5 w-3.5" />
              </Button>
            </div>

            <ImportResumeButton onImported={setResumeData} />

            <AlertDialog>

              <AlertDialogTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <RotateCcw className="h-3.5 w-3.5" /> Clear
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Clear entire resume?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will erase all your resume data and reset customization. This cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={clearAll}>Clear resume</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            <Button onClick={exportToPDF} className="gap-2 bg-gradient-primary">
              <Download className="h-4 w-4" />
              Export PDF
            </Button>
          </div>
        </div>

        {/* Template thumbnail strip */}
        <div className="border-t border-border bg-background/50">
          <div className="container mx-auto px-6 py-3 overflow-x-auto">
            <div className="flex gap-3 min-w-min">
              {templates.map((t) => {
                const active = selectedTemplate === t;
                return (
                  <button
                    key={t}
                    onClick={() => setSelectedTemplate(t)}
                    className={`group relative shrink-0 rounded-md overflow-hidden border-2 transition-all ${
                      active
                        ? "border-primary shadow-glow"
                        : "border-border hover:border-primary/50"
                    }`}
                    style={{ width: 90, height: 120 }}
                    title={templateNames[t]}
                  >
                    <div
                      className="absolute top-0 left-0 origin-top-left pointer-events-none bg-white"
                      style={{
                        width: 794,
                        height: 1123,
                        transform: `scale(${90 / 794})`,
                      }}
                    >
                      <ResumeRenderer
                        data={resumeData}
                        templateId={t}
                        customization={customization}
                      />
                    </div>
                    {active && (
                      <div className="absolute top-1 right-1 bg-primary text-primary-foreground rounded-full p-0.5 z-10">
                        <Check className="h-3 w-3" />
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent text-white text-[10px] font-medium py-1 px-1.5 text-center truncate">
                      {templateNames[t]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-6 flex-1">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-form-section rounded-lg p-6 shadow-card h-[calc(100vh-220px)] overflow-y-auto">
            <h2 className="text-xl font-semibold text-foreground mb-6">Resume Editor</h2>
            <CustomizationPanel customization={customization} onChange={setCustomization} />
            <Separator className="bg-border my-6" />
            <ResumeEditor data={resumeData} onChange={setResumeData} />
          </div>

          <div className="bg-preview-bg rounded-lg p-6 shadow-paper overflow-auto h-[calc(100vh-220px)]">
            <div className="flex justify-center">
              <div
                style={{
                  width: 794 * zoom,
                  height: "auto",
                }}
              >
                <div
                  style={{
                    transform: `scale(${zoom})`,
                    transformOrigin: "top left",
                    width: 794,
                  }}
                  className="shadow-lg"
                >
                  <ResumeRenderer
                    data={resumeData}
                    templateId={selectedTemplate}
                    customization={customization}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Builder;
