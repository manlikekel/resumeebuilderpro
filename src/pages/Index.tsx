import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { templateNames, templateDescriptions, TemplateId, sampleResumeData } from "@/types/resume";
import { TemplateThumb } from "@/components/resume/TemplateThumb";
import { ResumeRenderer } from "@/components/resume/ResumeRenderer";
import { ArrowRight, Sparkles, Download, Palette, Wand2, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

type Category = "All" | "Modern" | "Classic" | "Creative" | "Minimal";

const CATEGORIES: Record<Exclude<Category, "All">, TemplateId[]> = {
  Modern: ["modern", "tech", "gradient", "nordic", "infographic"],
  Classic: ["classic", "professional", "executive", "elegant", "academic"],
  Creative: ["creative", "artistic", "bold", "retro"],
  Minimal: ["minimal", "compact"],
};

const ALL_TEMPLATES: TemplateId[] = [
  "classic", "modern", "creative", "minimal", "executive", "professional",
  "elegant", "tech", "bold", "compact", "artistic", "academic",
  "gradient", "retro", "nordic", "infographic",
];

const CATEGORY_LABEL: Record<TemplateId, Exclude<Category, "All">> = Object.entries(CATEGORIES).reduce(
  (acc, [cat, ids]) => {
    ids.forEach((id) => (acc[id] = cat as Exclude<Category, "All">));
    return acc;
  },
  {} as Record<TemplateId, Exclude<Category, "All">>,
);

const Index = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<Category>("All");

  const templates = useMemo(
    () => (filter === "All" ? ALL_TEMPLATES : CATEGORIES[filter]),
    [filter],
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-30 bg-background/80">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-gradient-primary flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-semibold tracking-tight text-lg">Resumé<span className="text-primary">.</span></span>
          </div>
          <Button onClick={() => navigate("/builder")} size="sm" className="bg-gradient-primary gap-2">
            Start building <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </nav>

      {/* Hero — editorial split */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 -left-40 w-[520px] h-[520px] rounded-full bg-primary/20 blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full bg-accent/10 blur-[140px]" />
        </div>

        <div className="container mx-auto px-6 pt-20 pb-24 grid lg:grid-cols-[1.15fr_1fr] gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/60 bg-card/40 text-xs text-muted-foreground mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              16 templates · saves as you type · PDF, Word and print
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[1.02] tracking-tight text-foreground mb-6">
              A résumé that gets<br className="hidden sm:block" />{" "}
              <span className="italic text-primary">read</span>, not skimmed.
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg mb-10 leading-relaxed">
              Type your details once, switch between 16 designs, and download a PDF that people and hiring software can both read.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button onClick={() => navigate("/builder")} size="lg" className="bg-gradient-primary gap-2 h-12 px-6">
                Start building free <ArrowRight className="h-4 w-4" />
              </Button>
              <a href="#templates" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Or browse templates ↓
              </a>
            </div>

            <p className="mt-12 pt-6 border-t border-border/40 text-sm text-muted-foreground">
              Free, with no account and no watermark. Your resumes are saved in your own browser.
            </p>
          </div>

          {/* Floating template stack */}
          <div className="relative h-[560px] hidden lg:block">
            <div className="absolute top-4 right-16 w-[280px] shadow-2xl rounded-lg overflow-hidden rotate-6 origin-bottom-left ring-1 ring-border/40" style={{ height: 396 }}>
              <div style={{ transform: "scale(0.353)", transformOrigin: "top left", width: 794, height: 1123, background: "#fff" }}>
                <ResumeRenderer data={sampleResumeData} templateId="executive" />
              </div>
            </div>
            <div className="absolute top-20 right-4 w-[280px] shadow-2xl rounded-lg overflow-hidden -rotate-3 ring-1 ring-border/40" style={{ height: 396 }}>
              <div style={{ transform: "scale(0.353)", transformOrigin: "top left", width: 794, height: 1123, background: "#fff" }}>
                <ResumeRenderer data={sampleResumeData} templateId="modern" />
              </div>
            </div>
            <div className="absolute top-32 right-40 w-[280px] shadow-2xl rounded-lg overflow-hidden rotate-2 ring-1 ring-border/40" style={{ height: 396 }}>
              <div style={{ transform: "scale(0.353)", transformOrigin: "top left", width: 794, height: 1123, background: "#fff" }}>
                <ResumeRenderer data={sampleResumeData} templateId="creative" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature strip */}
      <section className="border-b border-border/40 bg-card/30">
        <div className="container mx-auto px-6 py-16 grid md:grid-cols-3 gap-8">
          {[
            { icon: Wand2, title: "Switch styles instantly", copy: "Type your info once, try all 16 templates without re-entering a thing." },
            { icon: Palette, title: "Colors & fonts, your call", copy: "Tune every accent, heading, and body font to match your personal brand." },
            { icon: Download, title: "PDFs with real text", copy: "Text in your PDF can be selected and searched, so applicant tracking systems can read it." },
          ].map(({ icon: Icon, title, copy }) => (
            <div key={title} className="flex gap-4">
              <div className="shrink-0 w-11 h-11 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1.5">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Templates gallery */}
      <section id="templates" className="container mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">The gallery</p>
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground">
              Pick a template. <span className="italic text-muted-foreground">Make it yours.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["All", "Modern", "Classic", "Creative", "Minimal"] as Category[]).map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-full text-sm border transition-all ${
                  filter === c
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border/60 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((templateId) => (
            <div
              key={templateId}
              className="group relative rounded-xl overflow-hidden border border-border/60 bg-card hover:border-primary/50 transition-all duration-300"
            >
              <div className="relative">
                <TemplateThumb data={sampleResumeData} templateId={templateId} ratio="210 / 200" />
                <div className="absolute top-3 left-3 px-2 py-1 rounded-md bg-background/90 backdrop-blur text-[10px] font-medium uppercase tracking-wider text-muted-foreground border border-border/60">
                  {CATEGORY_LABEL[templateId]}
                </div>
              </div>

              <div className="p-5 border-t border-border/60">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-semibold text-foreground">{templateNames[templateId]}</h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{templateDescriptions[templateId]}</p>
                  </div>
                </div>
                <Button
                  onClick={() => navigate(`/builder?template=${templateId}`)}
                  variant="outline"
                  className="w-full group-hover:bg-gradient-primary group-hover:text-primary-foreground group-hover:border-transparent transition-all gap-2"
                >
                  Use this template <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-border/40 bg-card/30">
        <div className="container mx-auto px-6 py-20">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Three steps</p>
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight">From blank page to ready to send.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {[
              { n: "01", title: "Fill in your story", copy: "Experience, education, licences, skills, languages and more. Or import a resume you already have." },
              { n: "02", title: "Style it your way", copy: "Try any of 16 designs. Change the colours and fonts, and see the real pages as you go." },
              { n: "03", title: "Export & apply", copy: "Tailor a copy to each job, add a cover letter, then download it as PDF or Word." },
            ].map((s) => (
              <div key={s.n} className="relative p-8 rounded-xl bg-background border border-border/60">
                <div className="font-serif text-5xl italic text-primary/40 mb-4">{s.n}</div>
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 py-24 text-center">
        <ShieldCheck className="h-10 w-10 text-primary mx-auto mb-6" />
        <h2 className="font-serif text-4xl md:text-5xl tracking-tight max-w-2xl mx-auto mb-6">
          Your next role deserves a résumé that earns the interview.
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto mb-8">
          No account needed. Your resumes stay in your browser. If you choose to import a file or use the AI tools, that text is sent to an AI service to do the work.
        </p>
        <Button onClick={() => navigate("/builder")} size="lg" className="bg-gradient-primary gap-2 h-12 px-8">
          Build my résumé <ArrowRight className="h-4 w-4" />
        </Button>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40">
        <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-primary flex items-center justify-center">
              <Sparkles className="h-3 w-3 text-primary-foreground" />
            </div>
            <span>Resumé — crafted for the modern job seeker.</span>
          </div>
          <p>© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
