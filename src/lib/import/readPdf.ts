import { headingOf } from "./parseLines";
import { Line, closeUp, makeLine } from "./lines";

interface Seg { x0: number; x1: number; y: number; text: string; size: number; bold: boolean }
interface Row { y: number; segs: Seg[] }
type Block = { kind: "full"; rows: Row[] } | { kind: "columns"; gutter: number; left: Row[]; right: Row[]; tall?: boolean };

interface TextItem { str: string; transform: number[]; width: number; height: number; fontName: string }

const toRows = (segs: Seg[]): Row[] => {
  const rows: Row[] = [];
  [...segs].sort((a, b) => b.y - a.y || a.x0 - b.x0).forEach((s) => {
    const row = rows.find((r) => Math.abs(r.y - s.y) < Math.min(s.size, r.segs[0].size) * 0.45);
    if (row) row.segs.push(s);
    else rows.push({ y: s.y, segs: [s] });
  });
  rows.forEach((r) => r.segs.sort((a, b) => a.x0 - b.x0));
  return rows.sort((a, b) => b.y - a.y);
};

/** Joins the small pieces a PDF stores into runs of text, splitting where there is a wide gap. */
const joinPieces = (pieces: Seg[]): Seg[] =>
  toRows(pieces).flatMap((row) => {
    const out: Seg[] = [];
    for (const p of row.segs) {
      const last = out[out.length - 1];
      const gap = last ? p.x0 - last.x1 : Infinity;
      const bulletOnly = last && /^[•●▪◦‣■○o\-–*·\uF0B7\uF0A7]$/.test(last.text.trim());
      if (last && gap < last.size * (bulletOnly ? 4 : 0.95)) {
        // Pieces that nearly touch belong to one word
        last.text += (gap > last.size * 0.16 && !/\s$/.test(last.text) && !/^\s/.test(p.text) ? " " : "") + p.text;
        last.x1 = Math.max(last.x1, p.x1);
        last.size = Math.max(last.size, p.size);
        last.bold = last.bold || (bulletOnly ? p.bold : false);
      } else out.push({ ...p });
    }
    return out;
  });

interface Region { gutter: number; from: number; to: number }

const level = (a: Seg[], b: Seg[]) => a.filter((s) => b.some((t) => Math.abs(t.y - s.y) < s.size * 0.4)).length / Math.max(1, a.length);
const crosses = (r: Row, x: number) => r.segs.some((s) => s.x0 < x - 1 && s.x1 > x + 1);

/** Finds a stretch of the page where text runs in two separate columns. */
const findColumns = (rows: Row[], width: number): Region | null => {
  let best: (Region & { score: number }) | null = null;
  for (let x = width * 0.18; x <= width * 0.82; x += 3) {
    for (let from = 0; from < rows.length; from++) {
      if (crosses(rows[from], x)) continue;
      let to = from;
      while (to + 1 < rows.length && !crosses(rows[to + 1], x)) to++;
      const segs = rows.slice(from, to + 1).flatMap((r) => r.segs);
      const left = segs.filter((s) => s.x1 <= x + 1), right = segs.filter((s) => s.x0 >= x - 1);
      const run = { from, to };
      from = to;
      if (left.length < 4 || right.length < 4) continue;
      const rl = level(right, left), lr = level(left, right);
      // Not columns: dates or links level with their entries, a rail of section names, or rows of a table
      if (rl > 0.85 && right.filter((s) => /\d{4}|present|\.\w{2,}/i.test(s.text)).length > right.length * 0.5) continue;
      if (lr > 0.85 && left.length < right.length * 0.5) continue;
      if (rl > 0.95 && lr > 0.95) continue;
      if (left.filter((s) => /\d{4}|present/i.test(s.text)).length > left.length * 0.35) continue;
      if (!right.some((s) => isHeading([s]))) continue;
      const score = Math.min(left.length, right.length);
      if (!best || score > best.score) best = { ...run, gutter: Math.min(...right.map((s) => s.x0)) - 2, score };
    }
  }
  return best && trim(rows, best);
};

const isHeading = (segs: Seg[]) => segs.length > 0 && !!headingOf({ segs: [segs[0].text], text: segs[0].text, bullet: false });

/** Leaves out single-column text above or below the two columns that only looks like part of the left one. */
const trim = (rows: Row[], { gutter, from, to }: Region): Region => {
  const hasRight = (r: Row) => r.segs.some((s) => s.x0 >= gutter);
  const paired = rows.findIndex((r, i) => i >= from && i <= to && isHeading(r.segs.filter((s) => s.x0 < gutter)) && isHeading(r.segs.filter((s) => s.x0 >= gutter)));
  if (paired > 0) from = paired;
  while (from < to && !hasRight(rows[from])) from++;
  let last = to;
  while (last > from && !hasRight(rows[last])) last--;
  const next = rows.findIndex((r, i) => i > last && i <= to && isHeading(r.segs));
  if (next > 0) to = next - 1;
  // A section below both columns whose entries sit side by side, such as references
  for (let i = to - 1; i > from + 2; i--) {
    const below = rows.slice(i + 1, to + 1);
    if (below.some((r) => isHeading(r.segs.filter((s) => s.x0 >= gutter)))) break;
    const belowRight = below.flatMap((r) => r.segs.filter((s) => s.x0 >= gutter)), belowLeft = below.flatMap((r) => r.segs.filter((s) => s.x0 < gutter));
    if (isHeading(rows[i].segs) && !hasRight(rows[i]) && hasRight(rows[i + 1]) && level(belowRight, belowLeft) > 0.8) { to = i - 1; break; }
  }
  return { gutter, from, to };
};

const cut = (rows: Row[], gutter: number, tall: boolean): Block => {
  // Rows are worked out again for each side, as a line in one column can sit between two in the other
  const side = (keep: (s: Seg) => boolean) => toRows(rows.flatMap((r) => r.segs.filter(keep)));
  return { kind: "columns", tall, gutter, left: side((s) => s.x0 < gutter), right: side((s) => s.x0 >= gutter) };
};

const pageBlocks = (rows: Row[], width: number, carried?: number): Block[] => {
  if (!rows.length) return [];
  // Columns that carry on from the page before may be nearly empty here, so they are looked for by position
  if (carried !== undefined) {
    let end = 0;
    while (end < rows.length && !crosses(rows[end], carried)) end++;
    if (end > 2) return [cut(rows.slice(0, end), carried, true), ...pageBlocks(rows.slice(end), width)];
  }
  const found = findColumns(rows, width);
  if (!found || found.to - found.from < 3) return [{ kind: "full", rows }];
  return [...pageBlocks(rows.slice(0, found.from), width), cut(rows.slice(found.from, found.to + 1), found.gutter, found.to - found.from > rows.length * 0.6), ...pageBlocks(rows.slice(found.to + 1), width)];
};

const rowLine = (r: Row): Line | null => {
  const line = makeLine(r.segs.map((s) => s.text), r.segs[0].x0, Math.max(...r.segs.map((s) => s.size)), r.segs[0].bold);
  return line && { ...line, xs: line.segs.length === r.segs.length ? r.segs.map((s) => s.x0) : undefined, end: r.segs[r.segs.length - 1].x1 };
};

const areaLines = (rows: Row[], column: boolean): (Line | null)[] => {
  const limit = Math.max(0, ...rows.flatMap((r) => r.segs.map((s) => s.x1)));
  return rows.map((r, i) => {
    const line = rowLine(r);
    return line && { ...line, limit, columnStart: column && i === 0 };
  });
};

/** Reads the text of a PDF in reading order, column by column. Runs entirely in the browser. */
export const readPdf = async (data: ArrayBuffer, loader?: { workerSrc?: string }): Promise<Line[]> => {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  let port: Worker | undefined;
  if (loader?.workerSrc) pdfjs.GlobalWorkerOptions.workerSrc = loader.workerSrc;
  else port = new (await import("pdfjs-dist/legacy/build/pdf.worker.min.mjs?worker")).default();
  const worker = port && new pdfjs.PDFWorker({ port } as never);
  const task = pdfjs.getDocument({ data: new Uint8Array(data), isEvalSupported: false, worker });
  const close = async () => { await task.destroy().catch(() => undefined); worker?.destroy(); port?.terminate(); };
  let doc;
  try { doc = await task.promise; }
  catch (e) {
    await close();
    if ((e as Error).name === "PasswordException") throw new Error("That PDF is locked with a password. Save a copy without one and try again.");
    throw new Error("That PDF couldn't be opened. It may be damaged.");
  }

  const pages: Block[][] = [];
  for (let n = 1; n <= Math.min(doc.numPages, 15); n++) {
    const page = await doc.getPage(n);
    const width = page.getViewport({ scale: 1 }).width;
    const { items } = await page.getTextContent();
    const names = new Map<string, boolean>();
    try {
      // Font names, which say whether text is bold, are only known once the page is processed
      await page.getOperatorList();
      items.forEach((it) => {
        const f = (it as TextItem).fontName;
        if (f && !names.has(f) && page.commonObjs.has(f)) names.set(f, /bold|black|heavy|semib|demi/i.test(page.commonObjs.get(f)?.name ?? ""));
      });
    } catch { /* bold is only a hint */ }
    const pieces: Seg[] = (items as TextItem[]).filter((it) => it.str && it.str.trim() && Math.abs(it.transform[1]) < 0.01).map((it) => ({
      x0: it.transform[4], x1: it.transform[4] + it.width, y: it.transform[5], text: closeUp(it.str),
      size: Math.hypot(it.transform[2], it.transform[3]) || it.height || 10, bold: names.get(it.fontName) ?? false,
    }));
    const last = pages[pages.length - 1]?.slice(-1)[0];
    pages.push(pageBlocks(toRows(joinPieces(pieces)), width, last?.kind === "columns" && last.tall ? last.gutter : undefined));
    page.cleanup();
  }
  await close();

  // A column that carries on over the page is read to its end before the next column starts
  const merged: Block[] = [];
  pages.flat().forEach((b) => {
    const last = merged[merged.length - 1];
    if (b.kind === "columns" && last?.kind === "columns" && Math.abs(b.gutter - last.gutter) < 25) {
      last.left.push(...b.left);
      last.right.push(...b.right);
    } else merged.push(b);
  });
  return merged
    .flatMap((b) => (b.kind === "full" ? areaLines(b.rows, false) : [...areaLines(b.left, true), ...areaLines(b.right, true)]))
    .filter((l): l is Line => !!l && !/^(page )?\d+( (of|\/) \d+)?$/i.test(l.text));
};
