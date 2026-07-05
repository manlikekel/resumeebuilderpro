import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Ruler } from "lucide-react";
import { usePrintMargin, setPrintMargin } from "@/lib/printSettings";

export const PrintMarginControl = () => {
  const margin = usePrintMargin();
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2" title="Print margin">
          <Ruler className="h-4 w-4" />
          {margin}mm
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-72">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Print margin</span>
            <span className="text-sm text-muted-foreground">{margin} mm</span>
          </div>
          <Slider
            min={0}
            max={25}
            step={1}
            value={[margin]}
            onValueChange={(v) => setPrintMargin(v[0] ?? 0)}
          />
          <p className="text-xs text-muted-foreground">
            Applies to both Print and PDF export. Tune to match your A4 printer's
            unprintable edge.
          </p>
        </div>
      </PopoverContent>
    </Popover>
  );
};
