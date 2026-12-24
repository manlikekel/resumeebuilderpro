import { ResumeCustomization, fontOptions } from "@/types/resume";
import { resolveFont } from "@/lib/resumeFonts";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Palette, RotateCcw } from "lucide-react";

interface Props {
  customization: ResumeCustomization;
  onChange: (customization: ResumeCustomization) => void;
}

const presetColors = [
  { label: "Classic Blue", primary: "#2563eb", text: "#1a1a1a", bg: "#ffffff" },
  { label: "Emerald", primary: "#059669", text: "#1a1a1a", bg: "#ffffff" },
  { label: "Ruby", primary: "#dc2626", text: "#1a1a1a", bg: "#ffffff" },
  { label: "Amber", primary: "#d97706", text: "#1a1a1a", bg: "#ffffff" },
  { label: "Purple", primary: "#7c3aed", text: "#1a1a1a", bg: "#ffffff" },
  { label: "Teal", primary: "#0d9488", text: "#1a1a1a", bg: "#ffffff" },
  { label: "Dark Mode", primary: "#60a5fa", text: "#e5e7eb", bg: "#1f2937" },
  { label: "Warm", primary: "#b45309", text: "#3e2723", bg: "#fffbeb" },
];

const inputClass = "bg-form-input border-border";

export const CustomizationPanel = ({ customization, onChange }: Props) => {
  const update = (field: keyof ResumeCustomization, value: string) => {
    onChange({ ...customization, [field]: value });
  };

  const applyPreset = (preset: typeof presetColors[0]) => {
    onChange({
      ...customization,
      primaryColor: preset.primary,
      textColor: preset.text,
      backgroundColor: preset.bg,
    });
  };

  const reset = () => {
    onChange({ primaryColor: '', textColor: '', backgroundColor: '', headingFont: '', bodyFont: '' });
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Palette className="h-4 w-4 text-primary" />
          <h3 className="font-semibold">Colours and fonts</h3>
        </div>
        <Button variant="outline" size="sm" onClick={reset} className="gap-1">
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </Button>
      </div>

      {/* Color Presets */}
      <div className="mb-4">
        <Label className="text-xs text-muted-foreground mb-2 block">Presets</Label>
        <div className="flex flex-wrap gap-2">
          {presetColors.map((preset) => (
            <button
              type="button"
              key={preset.label}
              onClick={() => applyPreset(preset)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-border hover:border-primary transition-colors text-xs"
            >
              <span
                className="w-3 h-3 rounded-full border border-border"
                style={{ backgroundColor: preset.primary }}
              />
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Colors */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="space-y-1.5">
          <Label className="text-xs">Accent</Label>
          <div className="flex gap-2 items-center">
            <input
              type="color"
              aria-label="Pick a colour"
              value={customization.primaryColor || "#2563eb"}
              onChange={(e) => update("primaryColor", e.target.value)}
              className="w-8 h-8 rounded cursor-pointer border border-border"
            />
            <Input
              value={customization.primaryColor}
              onChange={(e) => update("primaryColor", e.target.value)}
              placeholder="auto"
              className={`${inputClass} text-xs h-8`}
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Text</Label>
          <div className="flex gap-2 items-center">
            <input
              type="color"
              aria-label="Pick a colour"
              value={customization.textColor || "#1a1a1a"}
              onChange={(e) => update("textColor", e.target.value)}
              className="w-8 h-8 rounded cursor-pointer border border-border"
            />
            <Input
              value={customization.textColor}
              onChange={(e) => update("textColor", e.target.value)}
              placeholder="auto"
              className={`${inputClass} text-xs h-8`}
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Background</Label>
          <div className="flex gap-2 items-center">
            <input
              type="color"
              aria-label="Pick a colour"
              value={customization.backgroundColor || "#ffffff"}
              onChange={(e) => update("backgroundColor", e.target.value)}
              className="w-8 h-8 rounded cursor-pointer border border-border"
            />
            <Input
              value={customization.backgroundColor}
              onChange={(e) => update("backgroundColor", e.target.value)}
              placeholder="auto"
              className={`${inputClass} text-xs h-8`}
            />
          </div>
        </div>
      </div>

      {/* Fonts */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className="text-xs">Heading font</Label>
          <select
            value={resolveFont(customization.headingFont)}
            onChange={(e) => update("headingFont", e.target.value)}
            className="w-full h-9 rounded-md border border-border bg-form-input px-3 text-sm text-foreground"
          >
            {fontOptions.map((f) => (
              <option key={f.label} value={f.value}>{f.label}</option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Body font</Label>
          <select
            value={resolveFont(customization.bodyFont)}
            onChange={(e) => update("bodyFont", e.target.value)}
            className="w-full h-9 rounded-md border border-border bg-form-input px-3 text-sm text-foreground"
          >
            {fontOptions.map((f) => (
              <option key={f.label} value={f.value}>{f.label}</option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
};
