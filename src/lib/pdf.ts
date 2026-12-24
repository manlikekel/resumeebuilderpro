import { jsPDF } from "jspdf";
import { FontStyle, fontUrl } from "@/lib/resumeFonts";
import { Paged } from "@/lib/paginate";

/**
 * Draws a paginated resume as a real PDF: selectable text, shapes and links,
 * so applicant tracking systems can read it. Only photos, icons and gradients are images.
 */
const PT = 0.75;

interface Color { r: number; g: number; b: number; a: number }
interface Box { x: number; y: number; w: number; h: number }

interface Glyph { xMin: number; xMax: number; yMin: number; yMax: number }
interface FontData {
  characterToGlyph?: (code: number) => number;
  glyf?: { glyphFor: (id: number) => Glyph | null };
  head?: { unitsPerEm: number };
}

const parseColor = (css: string): Color => {
  const n = css.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0, 0];
  return { r: n[0], g: n[1], b: n[2], a: n[3] ?? 1 };
};

const fontCache = new Map<string, Promise<string>>();
const fetchFont = (url: string) => {
  let hit = fontCache.get(url);
  if (!hit) {
    hit = fetch(url).then(async (r) => {
      if (!r.ok) throw new Error("A font could not be loaded. Check your connection and try again.");
      const bytes = new Uint8Array(await r.arrayBuffer());
      let bin = "";
      for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode(...bytes.subarray(i, i + 8192));
      return btoa(bin);
    });
    hit.catch(() => fontCache.delete(url));
    fontCache.set(url, hit);
  }
  return hit;
};

const loadImage = async (src: string) => {
  const img = new Image();
  img.src = src;
  await img.decode();
  return img;
};

const drawGradient = (ctx: CanvasRenderingContext2D, css: string, w: number, h: number) => {
  const deg = Number(css.match(/([\d.]+)deg/)?.[1] ?? 180);
  const a = (deg * Math.PI) / 180;
  const len = Math.abs(w * Math.sin(a)) + Math.abs(h * Math.cos(a));
  const dx = (Math.sin(a) * len) / 2;
  const dy = (-Math.cos(a) * len) / 2;
  const g = ctx.createLinearGradient(w / 2 - dx, h / 2 - dy, w / 2 + dx, h / 2 + dy);
  const stops = [...css.matchAll(/(rgba?\([^)]+\))\s*([\d.]+)?%?/g)];
  stops.forEach((s, i) => g.addColorStop(s[2] !== undefined ? Number(s[2]) / 100 : i / Math.max(1, stops.length - 1), s[1]));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
};

export interface PdfResult { blob: Blob; missing: string[] }

export const renderPdf = async (p: Paged, title: string): Promise<PdfResult> => {
  // Layout pixels to points, including any shrinking to fit one page
  const S = PT * p.scale;
  const pdf = new jsPDF({ unit: "pt", format: p.paper, compress: true });
  pdf.setProperties({ title });
  for (let i = 1; i < p.pages; i++) pdf.addPage();

  const origin = p.root.getBoundingClientRect();
  const missing = new Set<string>();
  const registered = new Set<string>();
  const measure = document.createElement("canvas").getContext("2d")!;
  const svgCache = new Map<string, string>();

  const boxOf = (r: DOMRect): Box => ({ x: r.left - origin.left, y: r.top - origin.top, w: r.width, h: r.height });
  const pageOf = (y: number) => Math.min(p.pages - 1, Math.max(0, Math.floor(y / p.height)));
  const X = (x: number) => x * S + p.offsetX * PT;
  const Y = (y: number, k: number) => (y - k * p.height) * S + p.offsetY * PT;

  const alpha = (a: number, draw: () => void) => {
    if (a >= 0.999) return draw();
    pdf.saveGraphicsState();
    pdf.setGState(pdf.GState({ opacity: a, "stroke-opacity": a }));
    draw();
    pdf.restoreGraphicsState();
  };

  /** Runs `draw` once for each page the box touches, with the box cut to that page. */
  const perPage = (b: Box, draw: (cut: Box, page: number) => void) => {
    for (let k = pageOf(b.y); k <= pageOf(b.y + b.h - 0.5); k++) {
      const t = Math.max(b.y, k * p.height);
      const e = Math.min(b.y + b.h, (k + 1) * p.height);
      if (e - t <= 0) continue;
      pdf.setPage(k + 1);
      draw({ x: b.x, y: t, w: b.w, h: e - t }, k);
    }
  };

  const fill = (b: Box, c: Color, opacity: number, radius = 0) => {
    if (c.a * opacity <= 0 || b.w <= 0 || b.h <= 0) return;
    perPage(b, (cut, k) =>
      alpha(c.a * opacity, () => {
        pdf.setFillColor(c.r, c.g, c.b);
        const r = cut.h === b.h ? Math.min(radius, b.w / 2, b.h / 2) * S : 0;
        if (r > 0) pdf.roundedRect(X(cut.x), Y(cut.y, k), cut.w * S, cut.h * S, r, r, "F");
        else pdf.rect(X(cut.x), Y(cut.y, k), cut.w * S, cut.h * S, "F");
      }));
  };

  const radiusOf = (cs: CSSStyleDeclaration, b: Box) => {
    const v = cs.borderTopLeftRadius;
    return v.endsWith("%") ? (parseFloat(v) / 100) * Math.min(b.w, b.h) : parseFloat(v) || 0;
  };

  const borders = (cs: CSSStyleDeclaration, b: Box, opacity: number) => {
    const side = (s: "Top" | "Right" | "Bottom" | "Left") => ({
      w: cs[`border${s}Style`] === "none" ? 0 : parseFloat(cs[`border${s}Width`]) || 0,
      c: parseColor(cs[`border${s}Color`]),
      style: cs[`border${s}Style`],
    });
    const T = side("Top"), R = side("Right"), B = side("Bottom"), L = side("Left");
    const radius = radiusOf(cs, b);
    if (radius > 0 && T.w && R.w && B.w && L.w) {
      const k = pageOf(b.y);
      pdf.setPage(k + 1);
      alpha(T.c.a * opacity, () => {
        pdf.setDrawColor(T.c.r, T.c.g, T.c.b);
        pdf.setLineWidth(T.w * S);
        const r = Math.min(radius, b.w / 2) * S;
        pdf.roundedRect(X(b.x + T.w / 2), Y(b.y + T.w / 2, k), (b.w - T.w) * S, (b.h - T.w) * S, r, r, "S");
      });
      return;
    }
    const strip = (s: typeof T, box: Box, horizontal: boolean) => {
      if (!s.w) return;
      if (s.style === "double" && s.w >= 3) {
        const third = s.w / 3;
        if (horizontal) [0, 2].forEach((i) => fill({ ...box, y: box.y + i * third, h: third }, s.c, opacity));
        else [0, 2].forEach((i) => fill({ ...box, x: box.x + i * third, w: third }, s.c, opacity));
      } else if (horizontal && (s.style === "dashed" || s.style === "dotted")) {
        const dash = Math.max(3, s.w * 3);
        for (let x = box.x; x < box.x + box.w; x += dash * 2) fill({ ...box, x, w: Math.min(dash, box.x + box.w - x) }, s.c, opacity);
      } else fill(box, s.c, opacity);
    };
    strip(T, { ...b, h: T.w }, true);
    strip(B, { ...b, y: b.y + b.h - B.w, h: B.w }, true);
    strip(L, { ...b, w: L.w }, false);
    strip(R, { ...b, x: b.x + b.w - R.w, w: R.w }, false);
  };

  const raster = (b: Box, scale: number, radius: number, draw: (ctx: CanvasRenderingContext2D) => void) => {
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(b.w * scale));
    c.height = Math.max(1, Math.round(b.h * scale));
    const ctx = c.getContext("2d")!;
    ctx.scale(c.width / b.w, c.height / b.h);
    if (radius > 0) {
      ctx.beginPath();
      ctx.roundRect(0, 0, b.w, b.h, Math.min(radius, b.w / 2, b.h / 2));
      ctx.clip();
    }
    draw(ctx);
    return c;
  };

  const place = (data: string, b: Box, format: "PNG" | "JPEG") => {
    const k = pageOf(b.y);
    pdf.setPage(k + 1);
    pdf.addImage(data, format, X(b.x), Y(b.y, k), b.w * S, b.h * S, undefined, "FAST");
  };

  const gradient = (css: string, b: Box, radius: number) => {
    const scale = b.w > 100 ? 1 : 6;
    const full = raster(b, scale, radius, (ctx) => drawGradient(ctx, css, b.w, b.h));
    perPage(b, (cut, k) => {
      const part = document.createElement("canvas");
      part.width = full.width;
      part.height = Math.max(1, Math.round(cut.h * scale));
      part.getContext("2d")!.drawImage(full, 0, -Math.round((cut.y - b.y) * scale));
      pdf.addImage(part.toDataURL("image/png"), "PNG", X(cut.x), Y(cut.y, k), cut.w * S, cut.h * S, undefined, "FAST");
    });
  };

  const image = async (el: HTMLImageElement, cs: CSSStyleDeclaration, b: Box) => {
    const bw = parseFloat(cs.borderTopWidth) || 0;
    const inner = { x: b.x + bw, y: b.y + bw, w: b.w - bw * 2, h: b.h - bw * 2 };
    const img = await loadImage(el.src);
    const c = raster(inner, 4, radiusOf(cs, inner), (ctx) => {
      const s = Math.max(inner.w / img.naturalWidth, inner.h / img.naturalHeight);
      const w = img.naturalWidth * s, h = img.naturalHeight * s;
      ctx.drawImage(img, (inner.w - w) / 2, (inner.h - h) / 2, w, h);
    });
    place(c.toDataURL("image/png"), inner, "PNG");
  };

  const icon = async (el: SVGElement, cs: CSSStyleDeclaration, b: Box) => {
    const clone = el.cloneNode(true) as SVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("stroke", cs.color);
    clone.removeAttribute("style");
    const svg = new XMLSerializer().serializeToString(clone);
    let data = svgCache.get(svg);
    if (!data) {
      const img = await loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`);
      data = raster(b, 8, 0, (ctx) => ctx.drawImage(img, 0, 0, b.w, b.h)).toDataURL("image/png");
      svgCache.set(svg, data);
    }
    place(data, b, "PNG");
  };

  const setFont = async (cs: CSSStyleDeclaration) => {
    const family = cs.fontFamily.split(",")[0].replace(/["']/g, "").trim();
    const bold = Number(cs.fontWeight) >= 600;
    const italic = cs.fontStyle === "italic";
    const style: FontStyle = bold ? (italic ? "bolditalic" : "bold") : italic ? "italic" : "normal";
    const known = fontUrl(family, style) ? family : "Resume Arimo";
    const key = `${known}-${style}`.replace(/ /g, "");
    if (!registered.has(key)) {
      pdf.addFileToVFS(`${key}.ttf`, await fetchFont(fontUrl(known, style)!));
      // The style goes in the font name, so software reading the PDF can tell bold text apart
      pdf.addFont(`${key}.ttf`, key, "normal");
      registered.add(key);
    }
    pdf.setFont(key, "normal");
  };

  const text = async (node: Text, cs: CSSStyleDeclaration, opacity: number) => {
    const raw = node.data;
    if (!raw.trim()) return;
    // Group characters into the lines the browser laid out
    const lines: { s: string; l: number; r: number; t: number; b: number }[] = [];
    const range = document.createRange();
    let i = 0;
    for (const ch of raw) {
      range.setStart(node, i);
      range.setEnd(node, i + ch.length);
      i += ch.length;
      const r = range.getClientRects()[0];
      if (!r) { if (lines.length && !/\s/.test(ch)) lines[lines.length - 1].s += ch; continue; }
      const last = lines[lines.length - 1];
      const blank = /\s/.test(ch);
      if (last && Math.abs(last.t - r.top) < 2) {
        if (blank && r.width === 0) continue;
        last.s += blank ? " " : ch;
        last.r = Math.max(last.r, r.right);
      } else if (!blank) lines.push({ s: ch, l: r.left, r: r.right, t: r.top, b: r.bottom });
    }

    const size = parseFloat(cs.fontSize);
    const color = parseColor(cs.color);
    await setFont(cs);
    pdf.setFontSize(size * S);
    measure.font = `${cs.fontStyle} ${Number(cs.fontWeight) >= 600 ? 700 : 400} ${size}px ${cs.fontFamily}`;
    const ascent = measure.measureText("H").fontBoundingBoxAscent;
    const glyphs = pdf.getFont().metadata as unknown as FontData;
    const glyph = (ch: string) => glyphs.glyf?.glyphFor(glyphs.characterToGlyph?.(ch.codePointAt(0)!) ?? 0) ?? null;

    for (const ln of lines) {
      const full = (cs.textTransform === "uppercase" ? ln.s.toUpperCase() : ln.s).normalize("NFC");
      // Stacked accents with no single letter of their own (as in Yoruba) are placed by hand below
      const marks: { ch: string; at: number }[] = [];
      let s = "";
      for (const ch of full.replace(/\s+$/, "")) {
        if (/\p{Mn}/u.test(ch) && s) marks.push({ ch, at: s.length - 1 });
        else s += ch;
      }
      if (!s) continue;
      for (const ch of full) if (ch.trim() && glyphs.characterToGlyph && !glyphs.characterToGlyph(ch.codePointAt(0)!)) missing.add(ch);
      const y = ln.t - origin.top;
      const k = pageOf((y + ln.b - origin.top) / 2);
      // Measured without the trailing space, so the width is that of the visible text
      const spaces = ln.s.length - ln.s.replace(/\s+$/, "").length;
      const spacing = parseFloat(cs.letterSpacing) || 0;
      const natural = pdf.getStringUnitWidth(s, { charSpace: 0 } as never) * size;
      const spaceWidth = spaces ? pdf.getStringUnitWidth(" ") * size + spacing : 0;
      const target = ln.r - ln.l - spaces * spaceWidth;
      const charSpace = (target - natural) / s.length;
      pdf.setPage(k + 1);
      alpha(color.a * opacity, () => {
        pdf.setTextColor(color.r, color.g, color.b);
        pdf.text(s, X(ln.l - origin.left), Y(y + ascent, k), Math.abs(charSpace) > 0.005 ? { charSpace: charSpace * S } : {});
        for (const m of marks) {
          const base = glyph(s[m.at]), mark = glyph(m.ch), x = glyph("x");
          if (!base || !mark || !x) continue;
          const em = size / (glyphs.head?.unitsPerEm ?? 1000);
          const before = pdf.getStringUnitWidth(s.slice(0, m.at)) * size + charSpace * m.at;
          const dx = ((base.xMin + base.xMax) / 2 - (mark.xMin + mark.xMax) / 2) * em;
          const lift = mark.yMin > 0 ? Math.max(0, base.yMax - x.yMax) * em : 0;
          pdf.text(m.ch, X(ln.l - origin.left + before + dx), Y(y + ascent - lift, k));
        }
      });
      const url = /^\S+@\S+\.\w+$/.test(s.trim()) ? `mailto:${s.trim()}`
        : /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(s.trim()) && lines.length === 1
          ? s.trim().startsWith("http") ? s.trim() : `https://${s.trim()}` : null;
      if (url) pdf.link(X(ln.l - origin.left), Y(y, k), target * S, (ln.b - ln.t) * S, { url: cs.textTransform === "uppercase" ? url.toLowerCase() : url });
    }
  };

  const walk = async (el: Element, parentOpacity: number): Promise<void> => {
    const cs = getComputedStyle(el);
    if (cs.display === "none") return;
    const b = boxOf(el.getBoundingClientRect());
    const opacity = parentOpacity * Number(cs.opacity);
    if (el.tagName.toLowerCase() === "svg") return icon(el as SVGElement, cs, b);
    const radius = radiusOf(cs, b);
    if (cs.backgroundImage.includes("linear-gradient")) gradient(cs.backgroundImage, b, radius);
    else fill(b, parseColor(cs.backgroundColor), opacity, radius);
    if (el.tagName === "IMG") await image(el as HTMLImageElement, cs, b);
    borders(cs, b, opacity);
    for (const n of Array.from(el.childNodes)) {
      if (n.nodeType === Node.TEXT_NODE) await text(n as Text, cs, opacity);
      else if (n.nodeType === Node.ELEMENT_NODE) await walk(n as Element, opacity);
    }
  };

  await walk(p.root, 1);
  return { blob: pdf.output("blob"), missing: [...missing] };
};
