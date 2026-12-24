import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Copy, FileDown, FileType, Loader2, Plus, Sparkles, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { CoverLetter, ResumeData } from "@/types/resume";
import { writeCoverLetter } from "@/lib/ai";
import { resumeToPlainText } from "@/lib/resumeText";
import { elementToPdf } from "@/lib/exportResume";
import { safeFilename } from "@/lib/filename";
import { newId } from "@/lib/id";
import { warnMissing } from "./ExportMenu";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: ResumeData;
  letters: CoverLetter[];
  paper?: "a4" | "letter";
  onChange: (update: (l: CoverLetter[]) => CoverLetter[], separate?: boolean) => void;
}

export const CoverLettersDialog = ({ open, onOpenChange, data, letters, paper, onChange }: Props) => {
  const [id, setId] = useState<string | null>(null);
  const [job, setJob] = useState("");
  const [busy, setBusy] = useState(false);
  const page = useRef<HTMLDivElement>(null);
  const letter = letters.find((l) => l.id === id);
  const p = data.personal;

  const update = (target: string, patch: Partial<CoverLetter>, separate = false) =>
    onChange((all) => all.map((l) => (l.id === target ? { ...l, ...patch, updatedAt: Date.now() } : l)), separate);

  const add = () => {
    const l: CoverLetter = { id: newId(), title: "", body: "", updatedAt: Date.now() };
    onChange((all) => [l, ...all], true);
    setJob("");
    setId(l.id);
  };

  const attempt = async (fn: () => Promise<void>, fallback: string) => {
    setBusy(true);
    try { await fn(); }
    catch (e) { toast.error(e instanceof Error ? e.message : fallback); }
    finally { setBusy(false); }
  };

  const filename = safeFilename(["Cover letter", letter?.title, p.name].filter(Boolean).join(" - "));

  return (
    <Dialog open={open} onOpenChange={(o) => { onOpenChange(o); if (!o) setId(null); }}>
      <DialogContent className="max-w-2xl max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{letter ? "Cover letter" : "Cover letters"}</DialogTitle>
          <DialogDescription>Saved with this resume.</DialogDescription>
        </DialogHeader>

        {!letter ? (
          <div className="space-y-3">
            <Button onClick={add} className="w-full"><Plus className="h-4 w-4" /> New cover letter</Button>
            {!letters.length && <p className="text-sm text-muted-foreground text-center py-6">No cover letters yet.</p>}
            {letters.map((l) => (
              <div key={l.id} className="flex items-center gap-2 rounded-md border border-border p-3">
                <button type="button" className="flex-1 min-w-0 text-left" onClick={() => { setJob(""); setId(l.id); }}>
                  <span className="block font-medium truncate">{l.title || "Untitled letter"}</span>
                  <span className="block text-xs text-muted-foreground truncate">{l.body.slice(0, 90) || "Empty"}</span>
                </button>
                <Button variant="ghost" size="icon" aria-label={`Delete ${l.title || "letter"}`} onClick={() => {
                  onChange((all) => all.filter((x) => x.id !== l.id), true);
                  toast.success("Letter deleted", { description: "Use Undo to bring it back." });
                }}><Trash2 className="h-4 w-4" /></Button>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <Button variant="ghost" size="sm" onClick={() => setId(null)} className="-ml-2"><ArrowLeft className="h-4 w-4" /> All letters</Button>
            <div className="space-y-1.5">
              <Label htmlFor="cl-title">Job or company</Label>
              <Input id="cl-title" value={letter.title} onChange={(e) => update(letter.id, { title: e.target.value })} placeholder="e.g. Xejet, Lead engineer" />
            </div>
            <details open={!letter.body} className="rounded-md border border-border p-3">
              <summary className="cursor-pointer text-sm font-medium">Write it with AI</summary>
              <div className="space-y-3 pt-3">
                <Textarea value={job} onChange={(e) => setJob(e.target.value)} aria-label="Job description" placeholder="Paste the job advert here" className="min-h-[110px]" />
                <Button size="sm" disabled={busy || !job.trim()} onClick={() => attempt(async () => {
                  const target = letter.id;
                  const body = await writeCoverLetter({ resumeText: resumeToPlainText(data, { forAI: true }), jobDescription: job, name: p.name });
                  update(target, { body }, true);
                }, "The AI request didn't work")}>
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} {letter.body ? "Replace with a new draft" : "Write a draft"}
                </Button>
                <p className="text-xs text-muted-foreground">Sends your resume text, without contact details or references, to an AI service. Check the draft before you send it.</p>
              </div>
            </details>
            <div className="space-y-1.5">
              <Label htmlFor="cl-body">Letter</Label>
              <Textarea id="cl-body" value={letter.body} onChange={(e) => update(letter.id, { body: e.target.value })} className="min-h-[300px] leading-relaxed" placeholder="Dear Hiring Manager," />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button disabled={busy || !letter.body.trim()} onClick={() => attempt(async () => {
                if (page.current) warnMissing(await elementToPdf(page.current, filename, { margins: { x: 0, y: 0 }, paper }));
              }, "Couldn't create the PDF")}><FileDown className="h-4 w-4" /> PDF</Button>
              <Button variant="outline" disabled={busy || !letter.body.trim()} onClick={() => attempt(async () => {
                await (await import("@/lib/resumeDocx")).exportLetterToDocx(letter.body, p.name, `${filename}.docx`, paper);
              }, "Couldn't create the Word file")}><FileType className="h-4 w-4" /> Word</Button>
              <Button variant="outline" disabled={!letter.body.trim()} onClick={() => navigator.clipboard.writeText(letter.body).then(
                () => toast.success("Copied"), () => toast.error("Couldn't copy. Select the text and copy it instead."),
              )}><Copy className="h-4 w-4" /> Copy</Button>
            </div>
            {/* Off-screen page the PDF is made from */}
            <div aria-hidden="true" className="resume-paper" style={{ position: "fixed", left: -10000, top: 0, visibility: "hidden" }}>
              <div ref={page} style={{ width: 794, padding: "72px 76px", boxSizing: "border-box", fontFamily: "'Resume Arimo', sans-serif", fontSize: 14.5, lineHeight: 1.6, color: "#1a1a1a", background: "#ffffff" }}>
                {p.name && <h1 style={{ fontSize: 22, fontWeight: 700 }}>{p.name}</h1>}
                <p style={{ fontSize: 12.5, color: "#555", marginBottom: 32 }}>{[p.email, p.phone, p.location].filter(Boolean).join("  |  ")}</p>
                {letter.body.split("\n").map((l, i) => (l.trim() ? <p key={i} style={{ marginBottom: 12 }}>{l}</p> : null))}
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
