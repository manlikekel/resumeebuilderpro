import { useEffect, useRef, useState } from "react";
import { ResumeCustomization, ResumeData, TemplateId } from "@/types/resume";
import { PAGE_H, PAGE_W, buildSheets, paginate } from "@/lib/paginate";
import { loadFontsFor } from "@/lib/resumeFonts";
import { getResumeSource } from "@/lib/exportResume";
import { usePrintMargins } from "@/lib/printSettings";
import { ResumeRenderer } from "./ResumeRenderer";

interface ContentProps { data: ResumeData; templateId: TemplateId; customization: ResumeCustomization }

/** The unpaged resume, kept off screen. Preview, print and PDF are all built from it. */
export const ResumeSource = (props: ContentProps) => (
  <div id="resume-source" aria-hidden="true" style={{ position: "fixed", left: -10000, top: 0, width: PAGE_W, visibility: "hidden", pointerEvents: "none" }}>
    <ResumeRenderer {...props} />
  </div>
);

interface Props extends ContentProps {
  zoom: number | "fit";
  onLayout: (info: { pages: number; scale: number }) => void;
}

/** Shows the real A4 pages, exactly as they will print and export. */
export const PagedPreview = ({ data, templateId, customization, zoom, onLayout }: Props) => {
  const wrap = useRef<HTMLDivElement>(null);
  const sheets = useRef<HTMLDivElement>(null);
  const margins = usePrintMargins();
  const [pages, setPages] = useState(1);
  const [fit, setFit] = useState(0.75);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => { if (el.clientWidth > 0) setFit(Math.min(1, el.clientWidth / PAGE_W)); };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let live = true;
    const draw = () => {
      const source = getResumeSource();
      if (!live || !source || !sheets.current) return;
      const paged = paginate(source, margins);
      sheets.current.replaceChildren(...buildSheets(paged));
      setPages(paged.pages);
      paged.dispose();
    };
    const frame = requestAnimationFrame(() => {
      draw();
      // Draw again once fonts arrive, as they change the line breaks
      const source = getResumeSource();
      if (source) loadFontsFor(source).then(draw);
    });
    return () => { live = false; cancelAnimationFrame(frame); };
  }, [data, templateId, customization, margins]);

  const scale = zoom === "fit" ? fit : zoom;
  useEffect(() => onLayout({ pages, scale }), [pages, scale, onLayout]);
  const gap = 20;

  return (
    <div ref={wrap} className="w-full" role="img" aria-label={`Resume preview, ${pages} ${pages === 1 ? "page" : "pages"}`}>
      <div className="mx-auto" style={{ width: PAGE_W * scale, height: (PAGE_H * pages + gap * (pages - 1)) * scale }}>
        <div
          ref={sheets}
          id="resume-preview"
          className="flex flex-col text-black"
          style={{ width: PAGE_W, gap, transform: `scale(${scale})`, transformOrigin: "top left" }}
        />
      </div>
    </div>
  );
};
