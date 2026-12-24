/**
 * Splits a rendered resume into pages without cutting through text.
 * The result ("master") is one tall element whose page N starts at N * pageHeight;
 * the preview, print and the PDF are all produced from it.
 */
export type Paper = "a4" | "letter";
export const PAPER: Record<Paper, { name: string; w: number; h: number; css: string }> = {
  a4: { name: "A4", w: 794, h: 1122.52, css: "210mm 297mm" },
  letter: { name: "US Letter", w: 816, h: 1056, css: "8.5in 11in" },
};
const PX_PER_MM = 96 / 25.4;
/** Any smaller and body text drops below about 8pt, which is hard to read on paper. */
const MIN_SCALE = 0.82;

export interface PageOptions {
  margins: { x: number; y: number };
  paper?: Paper;
  /** Shrink the content, within reason, so it fits on one page */
  onePage?: boolean;
}

export interface Paged {
  root: HTMLElement;
  pages: number;
  paper: Paper;
  /** 1 unless shrunk to fit one page. All sizes in `root` are before scaling. */
  scale: number;
  width: number;
  height: number;
  offsetX: number;
  offsetY: number;
  dispose: () => void;
}

const HEADING = /^H[1-6]$/;
const ATOM = /^(P|H[1-6]|IMG|svg|SPAN|LI|A)$/;

const kids = (el: Element): HTMLElement[] =>
  (Array.from(el.children) as HTMLElement[]).filter(
    (c) => getComputedStyle(c).position !== "absolute" && (c.textContent?.trim() || c.tagName === "IMG" || c.querySelector("img")),
  );

const isRow = (el: Element) => {
  const cs = getComputedStyle(el);
  return cs.display === "grid" || (cs.display === "flex" && cs.flexDirection.startsWith("row"));
};

export const paginate = (source: HTMLElement, { margins, paper = "a4", onePage = false }: PageOptions): Paged => {
  const page = PAPER[paper];
  const offsetX = margins.x * PX_PER_MM;
  const offsetY = margins.y * PX_PER_MM;
  const fullWidth = page.w - offsetX * 2;
  const fullHeight = page.h - offsetY * 2;
  let scale = 1;
  let width = fullWidth;
  let height = fullHeight;
  // Breathing space where content meets a page break
  const pad = Math.max(12, 40 - offsetY);

  const host = document.createElement("div");
  host.className = "resume-paper";
  host.setAttribute("aria-hidden", "true");
  host.style.cssText = `position:absolute;left:-20000px;top:0;visibility:hidden;pointer-events:none`;
  const root = source.cloneNode(true) as HTMLElement;
  const setScale = (s: number) => {
    scale = s;
    width = fullWidth / s;
    height = fullHeight / s;
    host.style.width = root.style.width = `${width}px`;
    root.style.minHeight = `${height}px`;
  };
  setScale(1);
  host.appendChild(root);
  document.body.appendChild(host);

  const rect = (el: Element) => {
    const top = root.getBoundingClientRect().top;
    const r = el.getBoundingClientRect();
    return { t: r.top - top, b: r.bottom - top, h: r.height };
  };
  const top = (k: number) => (k === 0 ? 0 : k * height + pad);
  const bottom = (k: number) => (k + 1) * height - pad;

  const isAtom = (el: HTMLElement, h: number) =>
    ATOM.test(el.tagName) || kids(el).length === 0 || (h <= 110 && !(el.classList.contains("resume-lines") && el.children.length > 2));

  const fits = (el: Element, keep: number) => {
    const r = rect(el);
    const k = Math.max(0, Math.floor((r.t + 1) / height));
    return r.t >= top(k) - 1 && r.b + keep <= bottom(k) + 1;
  };

  const push = (el: HTMLElement) => {
    const r = rect(el);
    const k = Math.max(0, Math.floor((r.t + 1) / height));
    const target = r.t < top(k) - 1 ? top(k) : top(k + 1);
    // Twice, because collapsing margins can swallow part of the first push
    for (let i = 0; i < 2; i++) {
      const delta = target - rect(el).t;
      if (delta > 0.5) el.style.marginTop = `${parseFloat(getComputedStyle(el).marginTop) + delta}px`;
    }
  };

  // How much must stay with an element, so a page never ends on a bare heading or job title
  const keepAfter = (el: HTMLElement, first: boolean, next: Element | undefined) => {
    if (!next || el.parentElement?.classList.contains("resume-lines")) return 0;
    const heading = HEADING.test(el.tagName);
    if (!heading && !(first && rect(el).h <= 48)) return 0;
    const line = el.parentElement?.querySelector(".resume-lines > p");
    const toFirstLine = line ? rect(line).b - rect(el).b : 0;
    const toNext = rect(next).b - rect(el).b;
    // A short entry moves as one piece, so its heading has to go with all of it
    if (heading && rect(next).h <= 110 && toNext < 200) return toNext;
    return toFirstLine > 0 && toFirstLine < 160 ? toFirstLine : !heading ? 24 : toNext < 160 ? toNext : 72;
  };

  const leadFails = (el: HTMLElement, keep: number): boolean => {
    if (isAtom(el, rect(el).h)) {
      return !fits(el, keep) && rect(el).h + keep < height - pad * 2;
    }
    const c = kids(el);
    if (isRow(el)) {
      // Only the first row leads; later rows can move to the next page on their own
      const lead = rect(el).t + 40;
      return c.some((k) => rect(k).t < lead && leadFails(k, 0));
    }
    return leadFails(c[0], keepAfter(c[0], true, c[1]));
  };

  const visit = (el: HTMLElement, keep: number) => {
    if (fits(el, keep)) return;
    if (leadFails(el, keep)) push(el);
    if (isAtom(el, rect(el).h) || fits(el, keep)) return;
    const c = kids(el);
    const row = isRow(el);
    const lines = el.classList.contains("resume-lines");
    c.forEach((child, i) => {
      // The last line of a list never goes to the next page alone
      if (lines) return visit(child, i > 0 && i === c.length - 2 ? rect(c[i + 1]).h : 0);
      visit(child, row ? 0 : keepAfter(child, i === 0, c[i + 1]));
    });
  };

  const contentEnd = () => {
    let end = 0;
    root.querySelectorAll("*").forEach((el) => {
      if (el.children.length === 0 && (el.textContent?.trim() || el.tagName === "IMG")) end = Math.max(end, rect(el).b);
    });
    return end;
  };

  if (onePage) {
    for (let s = 1; s >= MIN_SCALE - 0.001 && contentEnd() > height - 20; s -= 0.02) setScale(s);
    // Too long even at the smallest readable size: better two normal pages than one tiny one
    if (contentEnd() > height - 20) setScale(1);
  }

  if (contentEnd() > height - 20) kids(root).forEach((c) => visit(c, 0));

  const pages = Math.max(1, Math.ceil((contentEnd() + 4) / height));
  // Fix the height so sidebars and backgrounds run to the foot of the last page
  root.style.height = `${pages * height}px`;
  root.style.minHeight = "0";
  root.style.overflow = "hidden";

  return { root, pages, paper, scale, width, height, offsetX, offsetY, dispose: () => host.remove() };
};

/** Builds one sheet per page from a paginated resume. */
export const buildSheets = (p: Paged): HTMLElement[] =>
  Array.from({ length: p.pages }, (_, i) => {
    const sheet = document.createElement("div");
    sheet.className = "resume-paper resume-sheet";
    sheet.style.cssText = `position:relative;width:${PAPER[p.paper].w}px;height:${PAPER[p.paper].h}px;background:#fff;overflow:hidden`;
    const area = document.createElement("div");
    area.style.cssText = `position:absolute;left:${p.offsetX}px;top:${p.offsetY}px;width:${p.width * p.scale}px;height:${p.height * p.scale}px;overflow:hidden`;
    const shift = document.createElement("div");
    shift.style.cssText = `position:absolute;left:0;top:${-i * p.height * p.scale}px;width:${p.width}px;transform:scale(${p.scale});transform-origin:0 0`;
    shift.appendChild(p.root.cloneNode(true));
    area.appendChild(shift);
    sheet.appendChild(area);
    return sheet;
  });
