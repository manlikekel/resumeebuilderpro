import { useDeferredValue, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { sampleResumeData } from "@/data/examples";
import { TemplateThumb } from "@/components/resume/TemplateThumb";
import { TemplateId, newTemplates, templateDescriptions, templateIds, templateNames } from "@/types/resume";

const GROUPS = {
  All: templateIds,
  Classic: ["sterling", "flagship", "classic", "professional", "executive", "elegant", "academic"],
  Modern: ["atlas", "modern", "tech", "gradient", "nordic", "infographic"],
  Creative: ["monogram", "creative", "artistic", "bold", "retro"],
  Minimal: ["flagship", "minimal", "compact"],
} satisfies Record<string, TemplateId[]>;
type Group = keyof typeof GROUPS;

const FEATURES = [
  ["A PDF that hiring software can read", "The text in your PDF is real text, so applicant tracking systems can read it. The preview shows the exact pages you'll send."],
  ["A version for every job", "Paste a job advert and get suggested wording based only on what you've written. You approve each change, and it's saved as a separate copy."],
  ["Room for licences and ratings", "Engineers, nurses, drivers and pilots can list licence numbers, ratings and expiry dates in a section of their own."],
  ["The sections you need", "Add your own, such as national service or volunteering, and move them into the order that suits you. Choose A4 or US Letter."],
  ["Cover letters kept alongside", "Write or draft a letter for each application. It stays with the resume it belongs to."],
  ["Import what you already have", "Bring in a PDF or Word file and carry on from there. It's read on your own device, not uploaded."],
] as const;

const Mark = ({ className = "" }: { className?: string }) => <span className={`text-xl font-bold tracking-tight ${className}`}>Resumé</span>;

const Index = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [hero, setHero] = useState<TemplateId>("flagship");
  const [group, setGroup] = useState<Group>("All");
  const shownName = useDeferredValue(name);
  const heroData = useMemo(
    () => (shownName.trim() ? { ...sampleResumeData, personal: { ...sampleResumeData.personal, name: shownName, email: "you@example.com", linkedin: "" } } : sampleResumeData),
    [shownName],
  );
  const start = (e?: React.FormEvent) => {
    e?.preventDefault();
    navigate(name.trim() ? `/builder?template=${hero}` : "/builder", { state: name.trim() ? { name: name.trim() } : null });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-pine text-white overflow-hidden">
        <nav className="mx-auto max-w-[1240px] px-5 sm:px-8 h-16 flex items-center justify-between">
          <Mark />
          <div className="flex items-center gap-6 text-sm font-medium">
            <a href="#templates" className="hidden sm:block text-white/80 hover:text-white">Templates</a>
            <button type="button" onClick={() => navigate("/builder")} className="rounded-md border border-white/35 px-3.5 py-1.5 hover:bg-white/10">Open the builder</button>
          </div>
        </nav>

        <header className="mx-auto max-w-[1240px] px-5 sm:px-8 grid lg:grid-cols-[1fr_minmax(0,520px)] gap-12 lg:gap-16">
          <div className="pt-12 sm:pt-20 lg:pb-28">
            <h1 className="text-[2.6rem] sm:text-6xl lg:text-[4.25rem] leading-[1.02] font-semibold tracking-[-0.035em]">Put your name on a better resume.</h1>
            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-white/80">Fill in your details once, choose from {templateIds.length} designs, and download a PDF ready to send. It's free, with no account and no watermark.</p>
            <form onSubmit={start} className="mt-9 max-w-md">
              <label htmlFor="your-name" className="block text-sm font-medium mb-2">Your name</label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  id="your-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoComplete="name" placeholder="Try it here"
                  className="h-12 w-full sm:w-auto sm:flex-1 min-w-0 shrink-0 sm:shrink rounded-md bg-white px-4 text-base text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-pine"
                />
                <button type="submit" className="h-12 shrink-0 rounded-md bg-[#cfe6d8] px-6 font-semibold text-pine hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Start my resume</button>
              </div>
            </form>
          </div>

          <div className="lg:pt-10">
            <div className="flex gap-5 mb-4 text-sm" role="group" aria-label="Choose a design to preview">
              {newTemplates.map((t) => (
                <button key={t} type="button" onClick={() => setHero(t)} aria-pressed={hero === t} className={`border-b-2 pb-1 font-medium ${hero === t ? "border-white" : "border-transparent text-white/70 hover:text-white"}`}>{templateNames[t]}</button>
              ))}
            </div>
            <div className="shadow-[0_30px_80px_-20px_rgba(0,0,0,.6)]"><TemplateThumb data={heroData} templateId={hero} ratio="210 / 232" /></div>
          </div>
        </header>
      </div>

      <main>
        <section id="templates" className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-20 sm:pt-28 scroll-mt-4">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em]">Choose a design</h2>
            <div className="flex flex-wrap gap-x-6 gap-y-2" role="group" aria-label="Filter designs">
              {(Object.keys(GROUPS) as Group[]).map((g) => (
                <button key={g} type="button" onClick={() => setGroup(g)} aria-pressed={group === g} className={`border-b-2 pb-1 text-sm font-semibold ${group === g ? "border-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>{g}</button>
              ))}
            </div>
          </div>
          <p className="mt-3 text-muted-foreground">You can change it at any time without retyping anything.</p>
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-8 gap-y-10">
            {GROUPS[group].map((t) => (
              <button key={t} type="button" onClick={() => navigate(`/builder?template=${t}`)} aria-label={`Use the ${templateNames[t]} design`} className="group flex flex-col justify-start items-stretch text-left rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                <div className="shadow-paper ring-1 ring-black/5 group-hover:ring-2 group-hover:ring-primary"><TemplateThumb data={sampleResumeData} templateId={t} ratio="210 / 297" /></div>
                <span className="mt-4 flex items-baseline justify-between gap-2 font-semibold">{templateNames[t]}{newTemplates.includes(t) && <span className="text-sm text-primary">New</span>}</span>
                <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{templateDescriptions[t]}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1240px] px-5 sm:px-8 py-24 sm:py-32 grid lg:grid-cols-[5fr_7fr] gap-10 lg:gap-16">
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] lg:sticky lg:top-10 self-start">Made for the whole application</h2>
          <dl className="border-t border-border">
            {FEATURES.map(([title, text]) => (
              <div key={title} className="border-b border-border py-6 grid sm:grid-cols-2 gap-x-8 gap-y-1.5">
                <dt className="text-lg font-semibold tracking-tight">{title}</dt>
                <dd className="leading-relaxed text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-t border-border bg-card">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-16 sm:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl font-semibold tracking-[-0.02em]">Your resumes stay in your browser</h2>
              <p className="mt-3 max-w-[62ch] leading-relaxed text-muted-foreground">There's no account to make, and you can download a backup to keep or move to another device. Files you import are read on your device too. If you choose to use an AI tool, the text it needs is sent to an AI service.</p>
            </div>
            <Button size="lg" className="h-12 px-7 text-base font-semibold shrink-0" onClick={() => navigate("/builder")}>Open the builder</Button>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-[1240px] px-5 sm:px-8 py-8 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
        <Mark className="text-foreground" />
        <p>Made by Emokhare Kelvin</p>
      </footer>
    </div>
  );
};

export default Index;
