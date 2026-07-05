import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, Loader2, Wand2, ClipboardCopy, Target, FileText, SpellCheck } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { ResumeData } from "@/types/resume";
import { resumeToPlainText } from "@/lib/resumeText";

interface Props {
  data: ResumeData;
  onApplySummary: (text: string) => void;
}

interface AtsResult {
  score: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  strengths: string[];
  improvements: string[];
}

interface GrammarResult {
  overallTone: string;
  issues: { original: string; suggestion: string; reason: string }[];
}

const call = async (action: string, payload: any) => {
  const { data, error } = await supabase.functions.invoke("ai-assistant", {
    body: { action, payload },
  });
  if (error) throw error;
  if (data?.error) throw new Error(data.error);
  return data?.result;
};

export const AIAssistantPanel = ({ data, onApplySummary }: Props) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);

  // Bullets
  const [bulletsRole, setBulletsRole] = useState("");
  const [bulletsCompany, setBulletsCompany] = useState("");
  const [bulletsText, setBulletsText] = useState("");
  const [bulletsOut, setBulletsOut] = useState("");

  // Summary
  const [summaryOut, setSummaryOut] = useState("");
  const [summaryNotes, setSummaryNotes] = useState("");

  // ATS
  const [jd, setJd] = useState("");
  const [ats, setAts] = useState<AtsResult | null>(null);

  // Cover letter
  const [coverJd, setCoverJd] = useState("");
  const [coverOut, setCoverOut] = useState("");

  // Grammar
  const [grammar, setGrammar] = useState<GrammarResult | null>(null);

  const resumeText = () => resumeToPlainText(data);

  const run = async (key: string, fn: () => Promise<void>) => {
    setLoading(key);
    try { await fn(); }
    catch (e: any) { toast.error(e?.message || "AI request failed"); }
    finally { setLoading(null); }
  };

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="gap-2 bg-gradient-primary">
          <Sparkles className="h-4 w-4" /> AI Assistant
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-primary" /> AI Resume Assistant
          </DialogTitle>
          <DialogDescription>Supercharge your resume with AI.</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="bullets" className="mt-2">
          <TabsList className="grid grid-cols-5 w-full">
            <TabsTrigger value="bullets" className="gap-1"><Wand2 className="h-3.5 w-3.5" />Bullets</TabsTrigger>
            <TabsTrigger value="summary" className="gap-1"><Sparkles className="h-3.5 w-3.5" />Summary</TabsTrigger>
            <TabsTrigger value="ats" className="gap-1"><Target className="h-3.5 w-3.5" />ATS</TabsTrigger>
            <TabsTrigger value="cover" className="gap-1"><FileText className="h-3.5 w-3.5" />Cover</TabsTrigger>
            <TabsTrigger value="grammar" className="gap-1"><SpellCheck className="h-3.5 w-3.5" />Grammar</TabsTrigger>
          </TabsList>

          {/* BULLETS */}
          <TabsContent value="bullets" className="space-y-3 mt-4">
            <p className="text-sm text-muted-foreground">Paste rough notes or weak bullets. AI rewrites them into strong, quantified achievements.</p>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Role</Label><Input value={bulletsRole} onChange={(e) => setBulletsRole(e.target.value)} placeholder="e.g. Senior Engineer" /></div>
              <div><Label>Company</Label><Input value={bulletsCompany} onChange={(e) => setBulletsCompany(e.target.value)} placeholder="e.g. Acme Inc." /></div>
            </div>
            <Textarea value={bulletsText} onChange={(e) => setBulletsText(e.target.value)} placeholder="Managed team. Worked on migration project. Improved performance." className="min-h-[120px]" />
            <Button
              disabled={loading === "bullets" || !bulletsText.trim()}
              onClick={() => run("bullets", async () => {
                const out = await call("rewrite_bullets", { position: bulletsRole, company: bulletsCompany, text: bulletsText });
                setBulletsOut(out);
              })}
              className="gap-2"
            >
              {loading === "bullets" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
              Rewrite Bullets
            </Button>
            {bulletsOut && (
              <div className="rounded-md border border-border bg-muted/40 p-3 space-y-2">
                <pre className="whitespace-pre-wrap text-sm font-sans">{bulletsOut}</pre>
                <Button variant="outline" size="sm" onClick={() => copy(bulletsOut)} className="gap-1"><ClipboardCopy className="h-3.5 w-3.5" /> Copy</Button>
              </div>
            )}
          </TabsContent>

          {/* SUMMARY */}
          <TabsContent value="summary" className="space-y-3 mt-4">
            <p className="text-sm text-muted-foreground">Generates a professional summary from your current resume.</p>
            <Textarea value={summaryNotes} onChange={(e) => setSummaryNotes(e.target.value)} placeholder="Optional: extra context or target industry" className="min-h-[80px]" />
            <Button
              disabled={loading === "summary"}
              onClick={() => run("summary", async () => {
                const out = await call("generate_summary", {
                  name: data.personal.name,
                  title: data.personal.title,
                  skills: data.skills.slice(0, 10).map(s => s.name).join(", "),
                  experience: data.experience.slice(0, 3).map(e => `${e.position} @ ${e.company}: ${e.description}`).join("\n"),
                  notes: summaryNotes,
                });
                setSummaryOut(out);
              })}
              className="gap-2"
            >
              {loading === "summary" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              Generate Summary
            </Button>
            {summaryOut && (
              <div className="rounded-md border border-border bg-muted/40 p-3 space-y-2">
                <p className="text-sm">{summaryOut}</p>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => { onApplySummary(summaryOut); toast.success("Applied to resume"); setOpen(false); }}>Apply to resume</Button>
                  <Button variant="outline" size="sm" onClick={() => copy(summaryOut)} className="gap-1"><ClipboardCopy className="h-3.5 w-3.5" /> Copy</Button>
                </div>
              </div>
            )}
          </TabsContent>

          {/* ATS */}
          <TabsContent value="ats" className="space-y-3 mt-4">
            <p className="text-sm text-muted-foreground">Paste a job description to score your resume against it.</p>
            <Textarea value={jd} onChange={(e) => setJd(e.target.value)} placeholder="Paste job description..." className="min-h-[140px]" />
            <Button
              disabled={loading === "ats" || !jd.trim()}
              onClick={() => run("ats", async () => {
                const out = await call("ats_score", { resumeText: resumeText(), jobDescription: jd });
                setAts(out);
              })}
              className="gap-2"
            >
              {loading === "ats" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Target className="h-4 w-4" />}
              Score My Resume
            </Button>
            {ats && (
              <div className="rounded-md border border-border p-4 space-y-3">
                <div className="flex items-center gap-4">
                  <div className="text-4xl font-bold text-primary">{ats.score}<span className="text-lg text-muted-foreground">/100</span></div>
                  <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-primary" style={{ width: `${ats.score}%` }} />
                  </div>
                </div>
                {ats.missingKeywords?.length > 0 && (
                  <div>
                    <div className="text-sm font-medium mb-1">Missing Keywords</div>
                    <div className="flex flex-wrap gap-1.5">
                      {ats.missingKeywords.map((k) => <span key={k} className="text-xs bg-destructive/10 text-destructive rounded px-2 py-0.5">{k}</span>)}
                    </div>
                  </div>
                )}
                {ats.matchedKeywords?.length > 0 && (
                  <div>
                    <div className="text-sm font-medium mb-1">Matched Keywords</div>
                    <div className="flex flex-wrap gap-1.5">
                      {ats.matchedKeywords.map((k) => <span key={k} className="text-xs bg-primary/10 text-primary rounded px-2 py-0.5">{k}</span>)}
                    </div>
                  </div>
                )}
                {ats.improvements?.length > 0 && (
                  <div>
                    <div className="text-sm font-medium mb-1">Improvements</div>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      {ats.improvements.map((i, idx) => <li key={idx}>{i}</li>)}
                    </ul>
                  </div>
                )}
                {ats.strengths?.length > 0 && (
                  <div>
                    <div className="text-sm font-medium mb-1">Strengths</div>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      {ats.strengths.map((i, idx) => <li key={idx}>{i}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          {/* COVER LETTER */}
          <TabsContent value="cover" className="space-y-3 mt-4">
            <p className="text-sm text-muted-foreground">Generate a tailored cover letter for a specific job.</p>
            <Textarea value={coverJd} onChange={(e) => setCoverJd(e.target.value)} placeholder="Paste job description..." className="min-h-[140px]" />
            <Button
              disabled={loading === "cover" || !coverJd.trim()}
              onClick={() => run("cover", async () => {
                const out = await call("cover_letter", { resumeText: resumeText(), jobDescription: coverJd, name: data.personal.name });
                setCoverOut(out);
              })}
              className="gap-2"
            >
              {loading === "cover" ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
              Generate Cover Letter
            </Button>
            {coverOut && (
              <div className="rounded-md border border-border bg-muted/40 p-3 space-y-2">
                <pre className="whitespace-pre-wrap text-sm font-sans">{coverOut}</pre>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => copy(coverOut)} className="gap-1"><ClipboardCopy className="h-3.5 w-3.5" /> Copy</Button>
                  <Button variant="outline" size="sm" onClick={() => {
                    const blob = new Blob([coverOut], { type: "text/plain" });
                    const a = document.createElement("a");
                    a.href = URL.createObjectURL(blob);
                    a.download = `${data.personal.name || "Cover"}-Letter.txt`;
                    a.click();
                  }}>Download .txt</Button>
                </div>
              </div>
            )}
          </TabsContent>

          {/* GRAMMAR */}
          <TabsContent value="grammar" className="space-y-3 mt-4">
            <p className="text-sm text-muted-foreground">Scan your resume for grammar, tone, and clarity issues.</p>
            <Button
              disabled={loading === "grammar"}
              onClick={() => run("grammar", async () => {
                const out = await call("grammar_check", { resumeText: resumeText() });
                setGrammar(out);
              })}
              className="gap-2"
            >
              {loading === "grammar" ? <Loader2 className="h-4 w-4 animate-spin" /> : <SpellCheck className="h-4 w-4" />}
              Run Grammar Check
            </Button>
            {grammar && (
              <div className="rounded-md border border-border p-4 space-y-3">
                <div className="text-sm"><span className="font-medium">Overall tone:</span> {grammar.overallTone}</div>
                {grammar.issues?.length === 0 ? (
                  <p className="text-sm text-primary">No significant issues found. Nice work!</p>
                ) : (
                  <div className="space-y-3">
                    {grammar.issues?.map((it, idx) => (
                      <div key={idx} className="border-l-2 border-primary pl-3 space-y-1">
                        <div className="text-xs text-muted-foreground line-through">{it.original}</div>
                        <div className="text-sm font-medium">{it.suggestion}</div>
                        <div className="text-xs text-muted-foreground italic">{it.reason}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
