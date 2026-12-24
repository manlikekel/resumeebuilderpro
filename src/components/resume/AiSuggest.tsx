import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";

interface Props {
  label: string;
  disabled?: boolean;
  disabledHint?: string;
  run: () => Promise<string>;
  onApply: (text: string) => void;
}

/** An AI button that shows its suggestion next to the field, to accept or ignore. */
export const AiSuggest = ({ label, disabled, disabledHint, run, onApply }: Props) => {
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState("");

  const go = async () => {
    setBusy(true);
    try { setText(await run()); }
    catch (e) { toast.error(e instanceof Error ? e.message : "The AI request didn't work"); }
    finally { setBusy(false); }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3 flex-wrap">
        <Button type="button" variant="outline" size="sm" className="gap-2" disabled={busy || disabled} onClick={go}>
          {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5 text-primary" />}
          {busy ? "Writing..." : text ? "Try again" : label}
        </Button>
        {disabled && disabledHint && <span className="text-xs text-muted-foreground">{disabledHint}</span>}
      </div>
      {text && (
        <div className="rounded-md border-l-2 border-primary bg-accent/60 p-3 space-y-3" role="status">
          <p className="whitespace-pre-wrap text-sm">{text}</p>
          <div className="flex gap-2">
            <Button type="button" size="sm" onClick={() => { onApply(text); setText(""); }}>Use this</Button>
            <Button type="button" size="sm" variant="ghost" onClick={() => setText("")}>Discard</Button>
          </div>
        </div>
      )}
    </div>
  );
};
