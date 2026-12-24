import { useEffect, useRef, useState } from "react";
import { ResumeCustomization, ResumeData, TemplateId } from "@/types/resume";
import { ResumeRenderer } from "./ResumeRenderer";

interface Props { data: ResumeData; templateId: TemplateId; customization?: ResumeCustomization; ratio?: string }

/** A small, non-interactive picture of the first page that fills its container's width. */
export const TemplateThumb = ({ data, templateId, customization, ratio = "210 / 270" }: Props) => {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setScale(el.clientWidth / 794);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} aria-hidden="true" className="relative w-full overflow-hidden bg-white text-black pointer-events-none select-none" style={{ aspectRatio: ratio }}>
      {scale > 0 && (
        <div className="absolute left-0 top-0" style={{ width: 794, transform: `scale(${scale})`, transformOrigin: "top left" }}>
          <ResumeRenderer data={data} templateId={templateId} customization={customization} />
        </div>
      )}
    </div>
  );
};
