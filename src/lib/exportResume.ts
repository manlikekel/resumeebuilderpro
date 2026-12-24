import { loadFontsFor } from "@/lib/resumeFonts";
import { buildSheets, paginate } from "@/lib/paginate";
import { getPrintMargins } from "@/lib/printSettings";
import { safeFilename } from "@/lib/filename";

const SOURCE = "#resume-source .resume-paper > *";
export const getResumeSource = () => document.querySelector<HTMLElement>(SOURCE);

/** Downloads the resume as a text-based PDF. Returns any characters the fonts couldn't draw. */
export const exportPdf = async (name: string): Promise<string[]> => {
  const source = getResumeSource();
  if (!source) throw new Error("Nothing to export yet.");
  return elementToPdf(source, name, getPrintMargins());
};

export const elementToPdf = async (source: HTMLElement, name: string, margins: { x: number; y: number }): Promise<string[]> => {
  const [{ renderPdf }, { saveAs }] = await Promise.all([import("@/lib/pdf"), import("file-saver")]);
  await loadFontsFor(source);
  const paged = paginate(source, margins);
  try {
    const { blob, missing } = await renderPdf(paged, name);
    saveAs(blob, `${safeFilename(name)}.pdf`);
    return missing;
  } finally {
    paged.dispose();
  }
};

/** Keeps the browser's own Print (menu or Ctrl+P) in step with the preview. */
export const enablePrint = () => {
  const root = document.createElement("div");
  root.id = "print-root";
  document.body.appendChild(root);
  document.body.classList.add("has-resume");
  const fill = () => {
    const source = getResumeSource();
    if (!source) return;
    const paged = paginate(source, getPrintMargins());
    root.replaceChildren(...buildSheets(paged));
    paged.dispose();
  };
  const clear = () => root.replaceChildren();
  window.addEventListener("beforeprint", fill);
  window.addEventListener("afterprint", clear);
  return () => {
    window.removeEventListener("beforeprint", fill);
    window.removeEventListener("afterprint", clear);
    document.body.classList.remove("has-resume");
    root.remove();
  };
};
