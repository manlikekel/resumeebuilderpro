import { useEffect, useRef, useState } from "react";
import { ResumeCustomization, ResumeData, TemplateId } from "@/types/resume";
import { PAPER, buildSheets, paginate } from "@/lib/paginate";
import { loadFontsFor } from "@/lib/resumeFonts";
import { getResumeSource } from "@/lib/exportResume";
import { usePrintMargins } from "@/lib/printSettings";
import { ResumeRenderer } from "./ResumeRenderer";

interface ContentProps { data: ResumeData; templateId: TemplateId; customization: ResumeCustomization }

/** The unpaged resume, kept off screen. Preview, print and PDF are all built from it. */
export const ResumeSource = (props: ContentProps) => (
  <div id="resume-source" aria-hidden="true" style={{ position: "fixed", left: -10000, top: 0, width: 794, visibility: "hidden", pointerEvents: "none" }}>
    <ResumeRenderer {...props} />
  </div>
);

interface Props extends ContentProps {
  zoom: number | "fit";
  onLayout: (info: { pages: number; scale: number; textScale: number }) => void;
}

/** Shows the real A4 pages, exactly as they will print and export. */
export const PagedPreview = ({ data, templateId, customization, zoom, onLayout }: Props) => {
  const wrap = useRef<HTMLDivElement>(null);
  const sheets = useRef<HTMLDivElement>(null);
  const margins = usePrintMargins();
  const { paper = "a4", onePage } = customization;
  const { w, h, name } = PAPER[paper];
  const [{ pages, textScale }, setResult] = useState({ pages: 1, textScale: 1 });
  const [fit, setFit] = useState(0.75);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => { if (el.clientWidth > 0) setFit(Math.min(1, el.clientWidth / w)); };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);

  useEffect(() => {
    let live = true;
    const draw = () => {
      const source = getResumeSource();
      if (!live || !source || !sheets.current) return;
      const paged = paginate(source, { margins, paper, onePage });
      sheets.current.replaceChildren(...buildSheets(paged));
      setResult({ pages: paged.pages, textScale: paged.scale });
      paged.dispose();
    };
    const frame = requestAnimationFrame(() => {
      draw();
      // Draw again once fonts arrive, as they change the line breaks
      const source = getResumeSource();
      if (source) loadFontsFor(source).then(draw);
    });
    return () => { live = false; cancelAnimationFrame(frame); };
  }, [data, templateId, customization, margins, paper, onePage]);

  const scale = zoom === "fit" ? fit : zoom;
  useEffect(() => onLayout({ pages, scale, textScale }), [pages, scale, textScale, onLayout]);
  const gap = 20;

  return (
    <div ref={wrap} className="w-full" role="img" aria-label={`Resume preview, ${name}, ${pages} ${pages === 1 ? "page" : "pages"}`}>
      <div className="mx-auto" style={{ width: w * scale, height: (h * pages + gap * (pages - 1)) * scale }}>
        <div
          ref={sheets}
          id="resume-preview"
          className="flex flex-col text-black"
          style={{ width: w, gap, transform: `scale(${scale})`, transformOrigin: "top left" }}
        />
      </div>
    </div>
  );
};
