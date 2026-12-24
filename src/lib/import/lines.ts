/** One visual line of a document. `segs` are parts separated by a wide gap or tab. */
export interface Line {
  segs: string[];
  text: string;
  x: number;
  /** Left edge of each part and right edge of the line, when the page layout is known */
  xs?: number[];
  end?: number;
  /** Right edge of the column or page area the line sits in */
  limit?: number;
  /** First line of a page column */
  columnStart?: boolean;
  size: number;
  bold: boolean;
  bullet: boolean;
}

const BULLET = /^\s*(?:[•●▪◦‣■□➢➤✓✔*\uF0B7\uF0A7\uF0D8\uF076]|[-–—o·](?=\s))\s*/;

/** Turns "E D U C A T I O N" back into "EDUCATION". */
export const closeUp = (s: string) => (/^\s*\p{Lu} \p{Lu} \p{Lu}\s*$/u.test(s) || /^\s*(?:\S\p{M}* ){3,}\S\p{M}*\s*$/u.test(s) ? s.replace(/(?<=\S) (?=\S)/g, "") : s);

export const makeLine = (segs: string[], x: number, size: number, bold: boolean, listItem = false): Line | null => {
  let parts = segs.map((s) => s.replace(/[\u00A0\u2002-\u200A]/g, " ").replace(/[\u200B\uFEFF\u00AD]/g, "").replace(/\s+/g, " ").trim()).filter(Boolean);
  if (!parts.length) return null;
  let bullet = listItem;
  if (BULLET.test(parts[0] + " ")) {
    bullet = true;
    parts = [parts[0].replace(BULLET, ""), ...parts.slice(1)].filter(Boolean);
    if (!parts.length) return null;
  }
  // Drop icons and other symbols that aren't text
  parts = parts.map((s) => s.replace(/^[»›>~#]+\s+|\s+~$|[\uE000-\uF8FF]|[\u{1F300}-\u{1FAFF}]|[✉☎✆⌖📞]/gu, "").trim()).filter(Boolean);
  if (!parts.length) return null;
  return { segs: parts, text: parts.join("\t"), x, size, bold, bullet };
};
