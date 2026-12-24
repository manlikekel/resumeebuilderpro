import { Line, makeLine } from "./lines";

/** Reads a Word file into lines, keeping headings, bold text, bullets and table cells. */
export const readDocx = async (data: ArrayBuffer): Promise<Line[]> => {
  const mammoth = (await import("mammoth")).default;
  let html: string;
  try { html = (await mammoth.convertToHtml({ arrayBuffer: data }, { styleMap: ["p[style-name='Title'] => h1:fresh"], ignoreEmptyParagraphs: true })).value; }
  catch { throw new Error("That Word file couldn't be opened. It may be damaged."); }
  return linesFromHtml(html);
};

export const linesFromHtml = (html: string): Line[] => {
  const body = new DOMParser().parseFromString(html, "text/html").body;
  body.querySelectorAll("img").forEach((i) => i.remove());
  body.querySelectorAll("br").forEach((b) => b.replaceWith("\n"));
  const out: Line[] = [];
  const add = (el: Element, list: boolean) => {
    const text = el.textContent ?? "";
    const bold = [...el.querySelectorAll("strong, b")].reduce((n, s) => n + (s.textContent?.length ?? 0), 0) > text.trim().length * 0.5 ||
      /^\s*<(strong|b)>/.test(el.innerHTML);
    const level = /^H([1-6])$/.exec(el.tagName);
    text.split("\n").forEach((t) => {
      const line = makeLine(t.split(/\t+| {4,}/), list ? 10 : 0, level ? 20 - Number(level[1]) : 11, bold || !!level, list);
      if (line) out.push(line);
    });
  };
  const visit = (el: Element, list = false) => {
    for (const child of Array.from(el.children)) {
      if (/^(P|H[1-6])$/.test(child.tagName)) add(child, list);
      else if (child.tagName === "LI") {
        const nested = child.querySelectorAll(":scope > ul, :scope > ol");
        nested.forEach((n) => n.remove());
        add(child, true);
        nested.forEach((n) => visit(n));
      } else visit(child, list);
    }
  };
  visit(body);
  return out;
};
