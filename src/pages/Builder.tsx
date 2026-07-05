import { useEffect, useRef, useState } from "react";
import { ResumeData, ResumeCustomization, TemplateId, defaultResumeData, defaultCustomization, templateNames } from "@/types/resume";
import { ResumeRenderer } from "@/components/resume/ResumeRenderer";
import { ResumeEditor } from "@/components/resume/ResumeEditor";
import { CustomizationPanel } from "@/components/resume/CustomizationPanel";
import { Button } from "@/components/ui/button";
import { ArrowLeft, RotateCcw, ZoomIn, ZoomOut, Check, Cloud, CloudOff } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Separator } from "@/components/ui/separator";
import { ImportResumeButton } from "@/components/resume/ImportResumeButton";
import { AIAssistantPanel } from "@/components/resume/AIAssistantPanel";
import { ResumeLibraryButton } from "@/components/resume/ResumeLibraryButton";
import { ExportMenu } from "@/components/resume/ExportMenu";
import { PrintMarginControl } from "@/components/resume/PrintMarginControl";
import { toast } from "sonner";
import {
  SavedResume,
  createResume,
  getCurrentId,
  getResume,
  listResumes,
  migrateLegacyState,
  setCurrentId,
  upsertResume,
} from "@/lib/resumeLibrary";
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

const bootstrap = (): SavedResume => {
  migrateLegacyState();
  const currentId = getCurrentId();
  if (currentId) {
    const r = getResume(currentId);
    if (r) return r;
  }
  const existing = listResumes();
  if (existing[0]) {
    setCurrentId(existing[0].id);
    return existing[0];
  }
  return createResume("My Resume");
};

const Builder = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [current] = useState<SavedResume>(() => bootstrap());
  const [currentId, setCurrentIdState] = useState<string>(current.id);
  const [name, setName] = useState<string>(current.name);
  const initialTemplate = (searchParams.get("template") as TemplateId) || current.template || "classic";

  const [selectedTemplate, setSelectedTemplate] = useState<TemplateId>(initialTemplate);
  const [resumeData, setResumeData] = useState<ResumeData>(current.data);
  const [customization, setCustomization] = useState<ResumeCustomization>(current.customization);
  const [zoom, setZoom] = useState(0.75);
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving">("saved");
  const firstRender = useRef(true);

  // Auto-save into the library entry
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    setSaveStatus("saving");
    const t = setTimeout(() => {
      upsertResume({ id: currentId, name, data: resumeData, customization, template: selectedTemplate });
      setSaveStatus("saved");
    }, 500);
    return () => clearTimeout(t);
  }, [resumeData, customization, selectedTemplate, currentId, name]);

  const loadResume = (r: SavedResume) => {
    setCurrentIdState(r.id);
    setName(r.name);
    setResumeData(r.data);
    setCustomization(r.customization);
    setSelectedTemplate(r.template);
    firstRender.current = true;
    toast.success(`Loaded "${r.name}"`);
  };

  const clearAll = () => {
    setResumeData(defaultResumeData);
    setCustomization(defaultCustomization);
    setSelectedTemplate("classic");
    toast.success("Resume cleared");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="border-b border-border bg-card sticky top-0 z-20 no-print">
        <div className="container mx-auto px-6 py-3 flex flex-wrap gap-4 justify-between items-center">
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => navigate("/")} className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              {saveStatus === "saved" ? (
                <><Cloud className="h-3.5 w-3.5 text-primary" /><span>Auto-saved</span></>
              ) : (
                <><CloudOff className="h-3.5 w-3.5 animate-pulse" /><span>Saving...</span></>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <ResumeLibraryButton
              currentId={currentId}
              currentName={name}
              onLoad={loadResume}
              onNew={loadResume}
              onRenameCurrent={setName}
            />

            <div className="hidden md:flex items-center gap-1 border border-border rounded-md p-1">
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setZoom((z) => Math.max(0.4, +(z - 0.1).toFixed(2)))}>
                <ZoomOut className="h-3.5 w-3.5" />
              </Button>
              <span className="text-xs w-10 text-center text-muted-foreground">{Math.round(zoom * 100)}%</span>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setZoom((z) => Math.min(1.5, +(z + 0.1).toFixed(2)))}>
                <ZoomIn className="h-3.5 w-3.5" />
              </Button>
            </div>

            <ImportResumeButton onImported={setResumeData} />
            <AIAssistantPanel
              data={resumeData}
              onApplySummary={(summary) => setResumeData({ ...resumeData, personal: { ...resumeData.personal, summary } })}
            />

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <RotateCcw className="h-3.5 w-3.5" /> Clear
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Clear this resume?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Erases all data and customization for "{name}". Cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={clearAll}>Clear</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            <PrintMarginControl />
            <ExportMenu data={resumeData} />
          </div>
        </div>

        <div className="border-t border-border bg-background/50">
          <div className="container mx-auto px-6 py-3 overflow-x-auto">
            <div className="flex gap-3 min-w-min">
              {templates.map((t) => {
                const active = selectedTemplate === t;
                return (
                  <button
                    key={t}
                    onClick={() => setSelectedTemplate(t)}
                    className={`group relative shrink-0 rounded-md overflow-hidden border-2 transition-all ${active ? "border-primary shadow-glow" : "border-border hover:border-primary/50"}`}
                    style={{ width: 90, height: 120 }}
                    title={templateNames[t]}
                  >
                    <div className="absolute top-0 left-0 origin-top-left pointer-events-none bg-white" style={{ width: 794, height: 1123, transform: `scale(${90 / 794})` }}>
                  <ResumeRenderer data={resumeData} templateId={t} customization={customization} />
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
          <div className="bg-form-section rounded-lg p-6 shadow-card h-[calc(100vh-220px)] overflow-y-auto no-print">
            <h2 className="text-xl font-semibold text-foreground mb-6">Resume Editor</h2>
            <CustomizationPanel customization={customization} onChange={setCustomization} />
            <Separator className="bg-border my-6" />
            <ResumeEditor data={resumeData} onChange={setResumeData} />
          </div>

          <div className="bg-preview-bg rounded-lg p-6 shadow-paper overflow-auto h-[calc(100vh-220px)] print-area">
            <div className="flex justify-center">
              <div style={{ width: 794 * zoom, height: "auto" }}>
                <div style={{ transform: `scale(${zoom})`, transformOrigin: "top left", width: 794 }} className="shadow-lg">
                  <ResumeRenderer id="resume-preview" data={resumeData} templateId={selectedTemplate} customization={customization} />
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
