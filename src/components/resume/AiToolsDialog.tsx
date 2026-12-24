import { ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { ResumeData } from "@/types/resume";
import { AtsResult, GrammarIssue, TailorResult, checkAts, checkGrammar, tailorResume } from "@/lib/ai";
import { applyTailoring, hasText, replaceText } from "@/lib/resumeEdits";
import { resumeToPlainText } from "@/lib/resumeText";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: ResumeData;
  onChange: (update: (d: ResumeData) => ResumeData, separate?: boolean) => void;
  /** Saves a tailored copy and opens it. Returns false if it couldn't be saved. */
  onSaveCopy: (label: string, data: ResumeData) => boolean;
}

const Go = ({ busy, disabled, onClick, children }: { busy: boolean; disabled?: boolean; onClick: () => void; children: ReactNode }) => (
  <Button type="button" onClick={onClick} disabled={busy || disabled}>{busy && <Loader2 className="h-4 w-4 animate-spin" />}{busy ? "Working..." : children}</Button>
);

const Chips = ({ title, items, tone }: { title: string; items: string[]; tone: string }) =>
  items.length ? (
    <div>
      <p className="text-sm font-medium mb-1.5">{title}</p>
      <div className="flex flex-wrap gap-1.5">{items.map((k) => <span key={k} className={`rounded px-2 py-0.5 text-xs border ${tone}`}>{k}</span>)}</div>
    </div>
  ) : null;

const Points = ({ title, items }: { title: string; items: string[] }) =>
  items.length ? (
    <div>
      <p className="text-sm font-medium mb-1">{title}</p>
      <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-0.5">{items.map((k) => <li key={k}>{k}</li>)}</ul>
    </div>
  ) : null;

export const AiToolsDialog = ({ open, onOpenChange, data, onChange, onSaveCopy }: Props) => {
  const [busy, setBusy] = useState(false);
  const [job, setJob] = useState("");
  const [label, setLabel] = useState("");
  const [tailored, setTailored] = useState<TailorResult | null>(null);
  const [skip, setSkip] = useState<string[]>([]);
  const [ats, setAts] = useState<AtsResult | null>(null);
  const [issues, setIssues] = useState<GrammarIssue[] | null>(null);
  const empty = !data.experience.length && !data.personal.summary;

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    try { await fn(); }
    catch (e) { toast.error(e instanceof Error ? e.message : "The AI request didn't work"); }
    finally { setBusy(false); }
  };

  const toggle = (key: string) => setSkip((s) => (s.includes(key) ? s.filter((k) => k !== key) : [...s, key]));

  const saveTailored = () => {
    if (!tailored) return;
    const kept = {
      ...tailored,
      summary: skip.includes("summary") ? "" : tailored.summary,
      experience: tailored.experience.filter((e) => !skip.includes(e.id)),
    };
    if (onSaveCopy(label.trim() || "Tailored", applyTailoring(data, kept))) {
      setTailored(null);
      onOpenChange(false);
    }
  };

  const jobBox = (
    <div className="space-y-1.5">
      <Label htmlFor="ai-job">Job description</Label>
      <Textarea id="ai-job" value={job} onChange={(e) => setJob(e.target.value)} placeholder="Paste the job advert here" className="min-h-[130px]" />
    </div>
  );

  const change = (key: string, title: string, before: string, after: string) => (
    <div key={key} className="rounded-md border border-border p-3">
      <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
        <Checkbox checked={!skip.includes(key)} onCheckedChange={() => toggle(key)} /> {title}
      </label>
      <div className="grid sm:grid-cols-2 gap-3 mt-2 text-sm">
        <div><p className="text-xs text-muted-foreground mb-1">Now</p><p className="whitespace-pre-wrap text-muted-foreground">{before || "(empty)"}</p></div>
        <div><p className="text-xs text-primary mb-1">Tailored</p><p className="whitespace-pre-wrap">{after}</p></div>
      </div>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>AI tools</DialogTitle>
          <DialogDescription>Your resume text is sent to an AI service to do this. Contact details, photo and references are not.</DialogDescription>
        </DialogHeader>
        {empty ? <p className="py-8 text-center text-sm text-muted-foreground">Add some experience or a summary first.</p> : (
          <Tabs defaultValue="tailor">
            <TabsList className="grid grid-cols-3 w-full">
              <TabsTrigger value="tailor">Tailor to a job</TabsTrigger>
              <TabsTrigger value="ats">Job match</TabsTrigger>
              <TabsTrigger value="grammar">Proofread</TabsTrigger>
            </TabsList>

            <TabsContent value="tailor" className="space-y-4 pt-2">
              {!tailored ? (
                <>
                  <div className="space-y-1.5">
                    <Label htmlFor="ai-label">Name for this version</Label>
                    <Input id="ai-label" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="e.g. Bombardier, B1 engineer" />
                  </div>
                  {jobBox}
                  <Go busy={busy} disabled={!job.trim()} onClick={() => run(async () => {
                    const r = await tailorResume(data, job);
                    if (!r.summary && !r.experience.length) throw new Error("The AI didn't suggest any changes. Try pasting more of the advert.");
                    setSkip([]);
                    setTailored(r);
                  })}>Suggest changes</Go>
                </>
              ) : (
                <>
                  <p className="text-sm text-muted-foreground">Check each change is true. Your current resume stays as it is; this is saved as a new one.</p>
                  {tailored.summary && change("summary", "Summary", data.personal.summary, tailored.summary)}
                  {tailored.experience.map((e) => {
                    const now = data.experience.find((x) => x.id === e.id);
                    return now ? change(e.id, [now.position, now.company].filter(Boolean).join(", ") || "Job", now.description, e.description) : null;
                  })}
                  <Points title="The job asks for these, but your resume doesn't show them" items={tailored.gaps} />
                  <div className="flex flex-wrap gap-2">
                    <Button onClick={saveTailored}>Save as a new resume</Button>
                    <Button variant="ghost" onClick={() => setTailored(null)}>Start again</Button>
                  </div>
                </>
              )}
            </TabsContent>

            <TabsContent value="ats" className="space-y-4 pt-2">
              {jobBox}
              <Go busy={busy} disabled={!job.trim()} onClick={() => run(async () => setAts(await checkAts(resumeToPlainText(data, { forAI: true }), job)))}>Check match</Go>
              {ats && (
                <div className="space-y-4 rounded-md border border-border p-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-semibold tabular-nums">{ats.score}</span>
                    <span className="text-sm text-muted-foreground">out of 100. An AI estimate, not a real employer's score.</span>
                  </div>
                  <Chips title="Found in your resume" items={ats.matchedKeywords} tone="border-primary/30 text-primary" />
                  <Chips title="Missing" items={ats.missingKeywords} tone="border-amber-700/40 text-amber-800 dark:text-amber-300" />
                  <Points title="Strengths" items={ats.strengths} />
                  <Points title="What to improve" items={ats.improvements} />
                </div>
              )}
            </TabsContent>

            <TabsContent value="grammar" className="space-y-4 pt-2">
              <Go busy={busy} onClick={() => run(async () => setIssues(await checkGrammar(resumeToPlainText(data, { forAI: true }))))}>Check my resume</Go>
              {issues?.length === 0 && <p className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-primary" /> No problems found.</p>}
              {issues?.map((it) => (
                <div key={it.original} className="rounded-md border border-border p-3 text-sm space-y-2">
                  <p><span className="line-through text-muted-foreground">{it.original}</span></p>
                  <p>{it.suggestion}</p>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-muted-foreground">{it.reason}</span>
                    {hasText(data, it.original) ? (
                      <Button size="sm" variant="outline" onClick={() => {
                        onChange((d) => replaceText(d, it.original, it.suggestion), true);
                        setIssues((l) => l?.filter((x) => x !== it) ?? null);
                      }}>Fix it</Button>
                    ) : <span className="text-xs text-muted-foreground">Change this one by hand</span>}
                  </div>
                </div>
              ))}
            </TabsContent>
          </Tabs>
        )}
      </DialogContent>
    </Dialog>
  );
};
