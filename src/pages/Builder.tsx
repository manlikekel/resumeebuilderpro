import { useCallback, useDeferredValue, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import {
  AlertTriangle, ArrowLeft, Check, Eraser, Eye, FileUp, Loader2, Mail, MoreHorizontal, Palette,
  Moon, PencilLine, Redo2, Sparkles, Sun, Undo2, ZoomIn, ZoomOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import {
  CoverLetter, ResumeCustomization, ResumeData, TemplateId,
  emptyResumeData, isEmptyResume, isTemplateId,
} from "@/types/resume";
import { SavedResume, addResume, createResume, openInitialResume, saveResume, setCurrentId } from "@/lib/resumeLibrary";
import { Example, examples } from "@/data/examples";
import { PAPER } from "@/lib/paginate";
import { enablePrint } from "@/lib/exportResume";
import { useTheme } from "@/hooks/useTheme";
import { useHistory } from "@/hooks/useHistory";
import { ResumeEditor } from "@/components/resume/ResumeEditor";
import { DesignPanel } from "@/components/resume/DesignPanel";
import { PagedPreview, ResumeSource } from "@/components/resume/PagedPreview";
import { ResumeLibraryButton } from "@/components/resume/ResumeLibraryButton";
import { ExportMenu } from "@/components/resume/ExportMenu";
import { AiToolsDialog } from "@/components/resume/AiToolsDialog";
import { CoverLettersDialog } from "@/components/resume/CoverLettersDialog";
import { useResumeImport } from "@/components/resume/useResumeImport";

interface Doc { data: ResumeData; customization: ResumeCustomization; template: TemplateId; letters: CoverLetter[] }
type Tab = "content" | "design" | "preview";
type SaveStatus = "saved" | "saving" | "error";

const docOf = ({ data, customization, template, letters }: SavedResume): Doc => ({ data, customization, template, letters });

const Builder = () => {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const { dark, toggleTheme } = useTheme();
  // The name typed on the homepage starts a resume; one already in progress is never overwritten
  const [first] = useState(() => {
    const typed = (location.state as { name?: string } | null)?.name?.trim();
    const opened = openInitialResume();
    if (!typed) return opened;
    const target = isEmptyResume(opened.data) ? opened : createResume(`${typed}'s resume`);
    const named = { ...target, data: { ...target.data, personal: { ...target.data.personal, name: typed } } };
    saveResume(named);
    return named;
  });
  const [id, setId] = useState(first.id);
  const [name, setName] = useState(first.name);
  const { value: doc, set, undo, redo, reset, canUndo, canRedo } = useHistory<Doc>(() => {
    const wanted = params.get("template");
    return { ...docOf(first), ...(isTemplateId(wanted) ? { template: wanted } : {}) };
  });
  const [status, setStatus] = useState<SaveStatus>("saved");
  const [tab, setTab] = useState<Tab>("content");
  const [zoom, setZoom] = useState<number | "fit">("fit");
  const [layout, setLayout] = useState({ pages: 1, scale: 0.75, textScale: 1 });
  const [aiOpen, setAiOpen] = useState(false);
  const [lettersOpen, setLettersOpen] = useState(false);

  // ---- Saving ----
  const latest = useRef({ id, name, ...doc });
  latest.current = { id, name, ...doc };
  const saved = useRef<{ id: string; name: string; doc: Doc }>({ id: first.id, name: first.name, doc: docOf(first) });
  const warned = useRef(false);

  const flush = useCallback(() => {
    const now = latest.current;
    const s = saved.current;
    const same = s.id === now.id && s.name === now.name && s.doc.data === now.data &&
      s.doc.customization === now.customization && s.doc.template === now.template && s.doc.letters === now.letters;
    if (same) return setStatus("saved");
    if (saveResume(now)) {
      saved.current = { id: now.id, name: now.name, doc: now };
      warned.current = false;
      setStatus("saved");
    } else {
      setStatus("error");
      if (!warned.current) {
        warned.current = true;
        toast.error("Your latest changes aren't saved", {
          description: "This browser's storage is full or blocked. Delete an old resume, or export this one now.",
          duration: 12000,
        });
      }
    }
  }, []);

  useEffect(() => {
    const s = saved.current;
    if (s.id === id && s.name === name && s.doc.data === doc.data && s.doc.customization === doc.customization && s.doc.template === doc.template && s.doc.letters === doc.letters) return;
    setStatus((v) => (v === "error" ? v : "saving"));
    const t = setTimeout(flush, 400);
    return () => clearTimeout(t);
  }, [doc, name, id, flush]);

  // Save straight away when the page is closed, refreshed, hidden or left
  useEffect(() => {
    const onHide = () => { if (document.visibilityState === "hidden") flush(); };
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", onHide);
      flush();
    };
  }, [flush]);

  // Used once, so a refresh doesn't undo a later template change
  useEffect(() => { if (params.has("template") || location.state) setParams({}, { replace: true, state: null }); }, [params, setParams, location.state]);
  useEffect(() => enablePrint(() => latest.current.customization), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey || document.querySelector("[role=dialog]")) return;
      const k = e.key.toLowerCase();
      if (k === "z") { e.preventDefault(); if (e.shiftKey) redo(); else undo(); }
      else if (k === "y") { e.preventDefault(); redo(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo, redo]);

  // ---- Changes ----
  const setData = useCallback((update: (d: ResumeData) => ResumeData, separate?: boolean) => set((d) => ({ ...d, data: update(d.data) }), separate), [set]);
  const setLetters = useCallback((update: (l: CoverLetter[]) => CoverLetter[], separate?: boolean) => set((d) => ({ ...d, letters: update(d.letters) }), separate), [set]);

  const { importing, notice, dismissNotice, openImport, retryWithAi, importInput } = useResumeImport((data) =>
    setData((d) => ({ ...data, personal: { ...data.personal, photo: data.personal.photo ?? d.personal.photo } }), true));

  const show = (r: SavedResume) => {
    saved.current = { id: r.id, name: r.name, doc: docOf(r) };
    // Same object references as `saved`, so opening a resume doesn't count as a change
    reset(saved.current.doc);
    setId(r.id);
    setName(r.name);
    setCurrentId(r.id);
    setStatus("saved");
  };

  const openResume = (r: SavedResume) => { flush(); dismissNotice(); show(r); setTab("content"); };

  const saveCopy = (label: string, data: ResumeData) => {
    const copy = addResume({ name: `${name} - ${label}`, data, customization: doc.customization, template: doc.template, letters: [] });
    if (!copy) { toast.error("There isn't enough browser storage for another resume."); return false; }
    openResume(copy);
    toast.success(`Saved as "${copy.name}"`);
    return true;
  };

  const loadExample = (ex: Example) =>
    set((d) => ({ ...d, data: ex.data, customization: { ...d.customization, order: undefined, hidden: undefined, ...ex.customization } }), true);

  const clear = () => {
    set((d) => ({ ...d, data: emptyResumeData, customization: { ...d.customization, order: undefined, hidden: undefined } }), true);
    toast.success("Resume cleared", { action: { label: "Undo", onClick: undo } });
  };

  const deferred = useDeferredValue(doc);
  const empty = isEmptyResume(doc.data);
  const step = (by: number) => setZoom(Math.min(1.5, Math.max(0.3, Math.round((layout.scale + by) * 10) / 10)));

  const tabs: { id: Tab; label: string; icon: typeof Eye }[] = [
    { id: "content", label: "Content", icon: PencilLine },
    { id: "design", label: "Design", icon: Palette },
    { id: "preview", label: "Preview", icon: Eye },
  ];
  const shown = tab === "preview" ? "content" : tab;

  return (
    <div className="h-dvh bg-background flex flex-col overflow-hidden">
      <ResumeSource data={deferred.data} templateId={deferred.template} customization={deferred.customization} />
      {importInput}

      <header className="border-b border-border bg-card shrink-0">
        <div className="px-2 sm:px-4 py-2 flex items-center gap-1 sm:gap-2">
          <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0" onClick={() => navigate("/")} aria-label="Back to home"><ArrowLeft className="h-4 w-4" /></Button>
          <ResumeLibraryButton
            currentId={id} currentName={name} onLoad={openResume} onRenameCurrent={setName}
            onBeforeOpen={flush} onDeletedCurrent={() => show(openInitialResume())}
          />
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground shrink-0" role="status">
            {status === "saved" && <><Check className="h-3.5 w-3.5 text-primary" /><span className="hidden sm:inline">Saved</span></>}
            {status === "saving" && <><Loader2 className="h-3.5 w-3.5 animate-spin" /><span className="hidden sm:inline">Saving</span></>}
            {status === "error" && <><AlertTriangle className="h-3.5 w-3.5 text-destructive" /><span className="text-destructive">Not saved</span></>}
          </span>
          <div className="flex-1" />
          <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0" onClick={undo} disabled={!canUndo} aria-label="Undo"><Undo2 className="h-4 w-4" /></Button>
          <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0" onClick={redo} disabled={!canRedo} aria-label="Redo"><Redo2 className="h-4 w-4" /></Button>
          <Button variant="outline" size="sm" className="hidden lg:inline-flex" onClick={openImport} disabled={importing}>
            {importing ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileUp className="h-4 w-4" />} Import
          </Button>
          <Button variant="outline" size="sm" className="hidden lg:inline-flex" onClick={() => setAiOpen(true)}><Sparkles className="h-4 w-4 text-primary" /> AI tools</Button>
          <Button variant="outline" size="sm" className="hidden lg:inline-flex" onClick={() => setLettersOpen(true)}><Mail className="h-4 w-4" /> Cover letters</Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="h-9 w-9 shrink-0" aria-label="More"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuItem className="gap-2 lg:hidden" onClick={openImport} disabled={importing}><FileUp className="h-4 w-4" /> Import a resume</DropdownMenuItem>
              <DropdownMenuItem className="gap-2 lg:hidden" onClick={() => setAiOpen(true)}><Sparkles className="h-4 w-4" /> AI tools</DropdownMenuItem>
              <DropdownMenuItem className="gap-2 lg:hidden" onClick={() => setLettersOpen(true)}><Mail className="h-4 w-4" /> Cover letters</DropdownMenuItem>
              <DropdownMenuSeparator className="lg:hidden" />
              <DropdownMenuItem className="gap-2" disabled={empty} onClick={clear}><Eraser className="h-4 w-4" /> Clear everything</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="gap-2" onClick={toggleTheme}>{dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />} {dark ? "Light mode" : "Dark mode"}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <ExportMenu data={doc.data} customization={doc.customization} />
        </div>
      </header>

      <div className="flex-1 min-h-0 lg:grid lg:grid-cols-[minmax(420px,5fr)_6fr] flex flex-col">
        <div className="lg:flex lg:flex-col lg:min-h-0 lg:border-r border-border contents">
          <nav className="shrink-0 border-b border-border bg-card px-4 flex justify-around lg:justify-start lg:gap-7" aria-label="Builder sections">
            {tabs.map(({ id: t, label, icon: Icon }) => (
              <button
                key={t} type="button" onClick={() => setTab(t)}
                aria-current={(tab === t || (tab === "preview" && t === "content")) ? "page" : undefined}
                className={`flex items-center gap-2 border-b-2 py-3 text-sm font-semibold transition-colors ${t === "preview" ? "lg:hidden" : ""} ${tab === t ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"} ${tab === "preview" && t === "content" ? "lg:border-primary lg:text-foreground" : ""}`}
              >
                <Icon className="h-4 w-4" /> {label}
              </button>
            ))}
          </nav>
          <main className={`flex-1 min-h-0 overflow-y-auto p-3 sm:p-4 ${tab === "preview" ? "hidden lg:block" : ""}`}>
            {shown === "content" ? (
              <>
                {notice && (
                  <div className="rounded-lg bg-accent p-5 mb-4" role="status">
                    <p className="font-semibold">{notice.kind === "check" ? "Check your import" : "That file couldn't be read here"}</p>
                    <p className="text-sm mt-1">{notice.message}</p>
                    <div className="flex flex-wrap items-center gap-2 mt-4">
                      <Button size="sm" onClick={dismissNotice}>{notice.kind === "check" ? "Looks right" : "Close"}</Button>
                      <Button size="sm" variant="outline" onClick={retryWithAi} disabled={importing}>{importing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 text-primary" />} Try with AI instead</Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">The file was read on your device. Trying with AI sends the whole file to an AI service.</p>
                  </div>
                )}
                {empty && (
                  <div className="rounded-lg bg-accent p-5 mb-4">
                    <p className="text-lg font-semibold tracking-tight">Start your resume</p>
                    <p className="text-sm mt-1 mb-4">Bring in one you already have, or fill in the form below.</p>
                    <div className="flex flex-wrap gap-2">
                      <Button size="sm" onClick={openImport} disabled={importing}>{importing ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileUp className="h-4 w-4" />} Import PDF or Word</Button>
                    </div>
                    <p className="text-sm mt-4 mb-1.5">Or start from an example and change it to yours:</p>
                    <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm font-semibold">
                      {examples.map((ex) => <button key={ex.id} type="button" onClick={() => loadExample(ex)} className="underline underline-offset-4 decoration-primary/40 hover:decoration-primary">{ex.label}</button>)}
                    </div>
                    <p className="text-xs text-muted-foreground mt-4">Your file is read on this device and isn't uploaded.</p>
                  </div>
                )}
                <ResumeEditor key={id} data={doc.data} onChange={setData} />
              </>
            ) : (
              <DesignPanel
                data={deferred.data} template={doc.template} customization={doc.customization} layout={layout}
                onTemplate={(template) => set((d) => (d.template === template ? d : { ...d, template }), true)}
                onCustomize={(customization) => set((d) => ({ ...d, customization }))}
              />
            )}
          </main>
        </div>

        <section className={`min-h-0 flex-1 flex-col bg-preview-bg ${tab === "preview" ? "flex" : "hidden lg:flex"}`} aria-label="Preview">
          <div className="shrink-0 flex items-center justify-between px-4 h-[45px] border-b border-border bg-card text-sm text-muted-foreground">
            <span>{layout.pages} {layout.pages === 1 ? "page" : "pages"}, {PAPER[doc.customization.paper ?? "a4"].name}</span>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => step(-0.1)} aria-label="Zoom out"><ZoomOut className="h-3.5 w-3.5" /></Button>
              <button type="button" className="w-20 text-center hover:text-foreground" onClick={() => setZoom("fit")} title="Fit to width">{zoom === "fit" ? "Fit" : `${Math.round(layout.scale * 100)}%`}</button>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => step(0.1)} aria-label="Zoom in"><ZoomIn className="h-3.5 w-3.5" /></Button>
            </div>
          </div>
          <div className="flex-1 min-h-0 overflow-auto p-3 sm:p-8">
            <PagedPreview data={deferred.data} templateId={deferred.template} customization={deferred.customization} zoom={zoom} onLayout={setLayout} />
          </div>
        </section>
      </div>

      <AiToolsDialog open={aiOpen} onOpenChange={setAiOpen} data={doc.data} onChange={setData} onSaveCopy={saveCopy} />
      <CoverLettersDialog key={id} open={lettersOpen} onOpenChange={setLettersOpen} data={doc.data} letters={doc.letters} paper={doc.customization.paper} onChange={setLetters} />
    </div>
  );
};

export default Builder;
