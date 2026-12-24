import { ReactNode } from "react";
import { Check } from "lucide-react";
import { ResumeCustomization, ResumeData, TemplateId, isEmptyResume, newTemplates, templateIds, templateNames } from "@/types/resume";
import { sampleResumeData } from "@/data/examples";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { PAPER, Paper } from "@/lib/paginate";
import { Slider } from "@/components/ui/slider";
import { setPrintMarginX, setPrintMarginY, usePrintMargins } from "@/lib/printSettings";
import { TemplateThumb } from "./TemplateThumb";
import { SectionOrder } from "./SectionOrder";
import { CustomizationPanel } from "./CustomizationPanel";

interface Props {
  data: ResumeData;
  template: TemplateId;
  customization: ResumeCustomization;
  onTemplate: (t: TemplateId) => void;
  onCustomize: (c: ResumeCustomization) => void;
  layout: { pages: number; scale: number; textScale: number };
}

const Card = ({ children }: { children: ReactNode }) => <section className="rounded-lg border border-border bg-card p-4">{children}</section>;

export const DesignPanel = ({ data, template, customization, onTemplate, onCustomize, layout }: Props) => {
  const { x, y } = usePrintMargins();
  const shown = isEmptyResume(data) ? sampleResumeData : data;
  return (
    <div className="space-y-4">
      <Card>
        <h3 className="font-semibold mb-3">Template</h3>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {templateIds.map((t) => (
            <button
              key={t} type="button" onClick={() => onTemplate(t)} aria-pressed={template === t}
              className={`relative rounded overflow-hidden border-2 text-left transition-colors ${template === t ? "border-primary" : "border-border hover:border-primary/50"}`}
            >
              <TemplateThumb data={shown} templateId={t} customization={customization} />
              <span className="flex justify-between gap-1 border-t border-border bg-card px-2 py-1.5 text-xs font-medium">
                <span className="truncate">{templateNames[t]}</span>
                {newTemplates.includes(t) && <span className="text-primary">New</span>}
              </span>
              {template === t && <span className="absolute top-1 right-1 bg-primary text-primary-foreground rounded-full p-0.5"><Check className="h-3 w-3" /></span>}
            </button>
          ))}
        </div>
      </Card>
      <Card><SectionOrder data={data} template={template} customization={customization} onChange={onCustomize} /></Card>
      <Card><CustomizationPanel customization={customization} onChange={onCustomize} /></Card>
      <Card>
        <h3 className="font-semibold mb-3">Page</h3>
        <div className="flex gap-6 mb-4" role="radiogroup" aria-label="Paper size">
          {(Object.keys(PAPER) as Paper[]).map((p) => (
            <label key={p} className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="radio" name="paper" className="h-4 w-4 accent-[hsl(var(--primary))]" checked={(customization.paper ?? "a4") === p} onChange={() => onCustomize({ ...customization, paper: p })} />
              {PAPER[p].name}{p === "letter" && <span className="text-muted-foreground">for the US and Canada</span>}
            </label>
          ))}
        </div>
        <div className="flex items-start justify-between gap-4 border-t border-border pt-4 mb-5">
          <div>
            <Label htmlFor="one-page">Fit on one page</Label>
            <p className="text-sm text-muted-foreground mt-1">
              {customization.onePage && layout.pages > 1
                ? "This is too long for one page at a readable size. Shorten some bullet points or hide a section."
                : customization.onePage && layout.textScale < 1
                  ? `Text is at ${Math.round(layout.textScale * 100)}% of its normal size.`
                  : "Makes the text a little smaller if it runs over."}
            </p>
          </div>
          <Switch id="one-page" checked={!!customization.onePage} onCheckedChange={(onePage) => onCustomize({ ...customization, onePage })} />
        </div>
        <h4 className="text-sm font-medium mb-1 border-t border-border pt-4">White border</h4>
        <p className="text-xs text-muted-foreground mb-4">Adds a border around each page. Useful if your printer can't print to the edge of the paper.</p>
        {([["Top and bottom", y, setPrintMarginY], ["Left and right", x, setPrintMarginX]] as const).map(([label, value, set]) => (
          <div key={label} className="mb-4 last:mb-0">
            <div className="flex justify-between text-sm mb-2"><span>{label}</span><span className="text-muted-foreground">{value} mm</span></div>
            <Slider min={0} max={25} step={1} value={[value]} onValueChange={(v) => set(v[0] ?? 0)} aria-label={`${label} border`} />
          </div>
        ))}
      </Card>
    </div>
  );
};
