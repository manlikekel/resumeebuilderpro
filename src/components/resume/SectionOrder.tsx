import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ResumeCustomization, ResumeData, TemplateId } from "@/types/resume";
import { completeOrder, filledSections, sectionTitle } from "@/lib/sections";
import { getResumeSource } from "@/lib/exportResume";
import { SortableList } from "./SortableList";

interface Props { data: ResumeData; template: TemplateId; customization: ResumeCustomization; onChange: (c: ResumeCustomization) => void }

const same = (a: string[], b: string[]) => a.length === b.length && a.every((x, i) => x === b[i]);

export const SectionOrder = ({ data, template, customization, onChange }: Props) => {
  const { order, hidden = [] } = customization;
  const [designOrder, setDesignOrder] = useState<string[]>([]);

  // Until the user moves something, the list follows the order the design itself uses
  useEffect(() => {
    if (order?.length) return;
    const found = [...(getResumeSource()?.querySelectorAll<HTMLElement>("[data-section]") ?? [])].map((e) => e.dataset.section!);
    setDesignOrder((now) => (same(now, found) ? now : found));
  }, [data, template, order, hidden]);

  const filled = filledSections(data);
  const base = completeOrder(order, data) ?? designOrder;
  const list = [...base.filter((k) => filled.includes(k)), ...filled.filter((k) => !base.includes(k))];
  const setOrder = (next: string[]) => onChange({ ...customization, order: next });
  const move = (i: number, by: number) => {
    const next = [...list];
    [next[i], next[i + by]] = [next[i + by], next[i]];
    setOrder(next);
  };
  const toggle = (k: string) => onChange({ ...customization, hidden: hidden.includes(k) ? hidden.filter((x) => x !== k) : [...hidden, k] });

  return (
    <>
      <div className="flex items-center justify-between gap-3 mb-1 min-h-9">
        <h3 className="font-semibold">Sections</h3>
        {!!order?.length && <Button type="button" variant="ghost" size="sm" onClick={() => onChange({ ...customization, order: undefined })}>Use the design's order</Button>}
      </div>
      <p className="text-sm text-muted-foreground mb-3">Move a section up or down, or hide it. In two-column designs, sections stay in their own column.</p>
      {!list.length && <p className="text-sm text-muted-foreground">Sections appear here once you've filled them in.</p>}
      <div className="divide-y divide-border">
        <SortableList
          items={list.map((id) => ({ id }))}
          onReorder={(x) => setOrder(x.map((i) => i.id))}
          renderItem={({ id }, i, handle) => {
            const title = sectionTitle(id, data);
            const off = hidden.includes(id);
            return (
              <div className="flex items-center gap-1 py-1 bg-card">
                {handle}
                <span className={`flex-1 min-w-0 truncate text-sm ${off ? "text-muted-foreground line-through" : "font-medium"}`}>{title}</span>
                <Button type="button" variant="ghost" size="icon" className="h-8 w-8" disabled={i === 0} onClick={() => move(i, -1)} aria-label={`Move ${title} up`}><ArrowUp className="h-4 w-4" /></Button>
                <Button type="button" variant="ghost" size="icon" className="h-8 w-8" disabled={i === list.length - 1} onClick={() => move(i, 1)} aria-label={`Move ${title} down`}><ArrowDown className="h-4 w-4" /></Button>
                <Button type="button" variant="ghost" size="icon" className="h-8 w-8" onClick={() => toggle(id)} aria-label={`${off ? "Show" : "Hide"} ${title}`} aria-pressed={off}>{off ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</Button>
              </div>
            );
          }}
        />
      </div>
    </>
  );
};
