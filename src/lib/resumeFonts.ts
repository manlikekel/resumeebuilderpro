/** One set of bundled fonts drives the preview, print and the PDF, so all three match on any device. */
const files = import.meta.glob("../assets/fonts/*.ttf", { eager: true, query: "?url", import: "default" }) as Record<string, string>;

const FAMILIES: Record<string, string> = {
  "Resume Arimo": "Arimo",
  "Resume Tinos": "Tinos",
  "Resume Cousine": "Cousine",
  "Resume Gelasio": "Gelasio",
  "Resume EB Garamond": "EBGaramond",
  "Resume Inter": "Inter",
  "Resume Source Sans": "SourceSans3",
};

export type FontStyle = "normal" | "bold" | "italic" | "bolditalic";
const SUFFIX: Record<FontStyle, string> = { normal: "Regular", bold: "Bold", italic: "Italic", bolditalic: "BoldItalic" };

export const fontUrl = (family: string, style: FontStyle): string | undefined =>
  files[`../assets/fonts/${FAMILIES[family]}-${SUFFIX[style]}.ttf`];

if (typeof document !== "undefined" && !document.getElementById("resume-fonts")) {
  const el = document.createElement("style");
  el.id = "resume-fonts";
  el.textContent = Object.keys(FAMILIES)
    .flatMap((family) => (Object.keys(SUFFIX) as FontStyle[]).map((s) =>
      `@font-face{font-family:'${family}';src:url('${fontUrl(family, s)}') format('truetype');font-weight:${s.startsWith("bold") ? 700 : 400};font-style:${s.endsWith("italic") ? "italic" : "normal"};font-display:swap}`))
    .join("");
  document.head.appendChild(el);
}

const OLD_FONTS: [RegExp, string][] = [
  [/^'?(Georgia)/, "'Resume Gelasio', serif"],
  [/^'?(Times)/, "'Resume Tinos', serif"],
  [/^'?(Garamond)/, "'Resume EB Garamond', serif"],
  [/^'?(Courier|Consolas)/, "'Resume Cousine', monospace"],
  [/^'?(Verdana|Trebuchet)/, "'Resume Source Sans', sans-serif"],
  [/^'?(Helvetica|Arial)/, "'Resume Arimo', sans-serif"],
];

/** Maps font choices saved by earlier versions onto the bundled fonts. */
export const resolveFont = (stack: string): string =>
  !stack || stack.startsWith("'Resume ") ? stack : OLD_FONTS.find(([re]) => re.test(stack))?.[1] ?? "";

/** Waits for every font used inside `el`, so measurements are final. */
export const loadFontsFor = async (el: Element): Promise<void> => {
  const wanted = new Set<string>();
  [el, ...Array.from(el.querySelectorAll("*"))].forEach((n) => {
    const cs = getComputedStyle(n);
    wanted.add(`${cs.fontStyle} ${Number(cs.fontWeight) >= 600 ? 700 : 400} 16px ${cs.fontFamily}`);
  });
  await Promise.all([...wanted].map((f) => document.fonts.load(f).catch(() => [])));
};
