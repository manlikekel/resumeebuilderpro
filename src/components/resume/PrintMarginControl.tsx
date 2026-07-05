import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Ruler } from "lucide-react";
import { usePrintMargins, setPrintMarginX, setPrintMarginY } from "@/lib/printSettings";

export const PrintMarginControl = () => {
  const { x, y } = usePrintMargins();
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2" title="Print margins">
          <Ruler className="h-4 w-4" />
          {y}×{x}mm
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80">
        <div className="space-y-5">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Vertical margin (top/bottom)</span>
              <span className="text-sm text-muted-foreground">{y} mm</span>
            </div>
            <Slider min={0} max={25} step={1} value={[y]} onValueChange={(v) => setPrintMarginY(v[0] ?? 0)} />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Horizontal margin (left/right)</span>
              <span className="text-sm text-muted-foreground">{x} mm</span>
            </div>
            <Slider min={0} max={25} step={1} value={[x]} onValueChange={(v) => setPrintMarginX(v[0] ?? 0)} />
          </div>
          <p className="text-xs text-muted-foreground">
            Applies to both Print and PDF export. Tune to match your A4 printer's
            unprintable edge.
          </p>
        </div>
      </PopoverContent>
    </Popover>
  );
};
