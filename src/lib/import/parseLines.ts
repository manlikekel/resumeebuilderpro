import { Line, closeUp } from "./lines";

/**
 * Sorts the lines of a resume into sections using layout and wording alone, with no AI.
 * Anything it can't place is kept in a section of its own rather than dropped.
 */
type SectionKind = "summary" | "experience" | "education" | "skills" | "projects" | "certifications" | "licences" | "languages" | "references" | "contact" | "custom";
interface Section { kind: SectionKind; title: string; lines: Line[] }
type Item = Record<string, string | boolean | number>;

const HEADINGS: [SectionKind, RegExp][] = [
  ["summary", /^((professional|career|executive|personal|brief|candidate) )?(summary|profile|statement|objectives?|overview)( statement)?$|^(career|professional) (objectives?|goals?)$|^about( me)?$|^summary of qualifications$/],
  ["experience", /^((professional|work|working|employment|job|career|relevant|industry|related|practical|other|previous|additional) )*(experiences?|history|employment|background)( history| record)?$|^(internships?|positions held|employment|career history)( experience)?$/],
  ["education", /^(education|academics?)( (and|&) (training|qualifications?|certifications?))?$|^(academic|educational) (background|qualifications?|history|record)$|^qualifications?$|^education(al)? (background|history|qualifications?)$|^academic and professional qualifications$/],
  ["skills", /^((technical|key|core|professional|relevant|soft|hard|personal|it|computer|main|other|top) )*(skills?|competenc(y|ies)|strengths|expertise|proficiencies)( (and|&) (abilities|tools|competencies|expertise|interests|strengths))?$|^(areas? of expertise|tech stack|tools( (and|&) technologies)?|technologies|skill set)$/],
  ["licences", /^((professional|aircraft|maintenance) )*(licen[cs]es?|type ratings?|ratings)( (and|&) ((type )?ratings?|registrations?|approvals?))?$|^professional registrations?$/],
  ["certifications", /^((professional|technical|relevant) )*(certifications?|certificates?|courses?|trainings?|licen[cs]es)( (and|&|\/) (certifications?|certificates?|training|courses?|licen[cs]es?|awards|professional development))*( attended| courses)?$|^professional (development|training)$/],
  ["projects", /^((key|personal|selected|academic|notable|recent|major|side) )*projects?$|^publications (and|&) projects$/],
  ["languages", /^languages?( (skills|spoken|proficiency))?$/],
  ["references", /^((professional|character) )?(references?|referees?)$/],
  ["contact", /^(contact|contacts|contact (details|information|info|me)|personal (details|information|info|data)|bio ?data|details)$/],
  ["custom", /^(((community|voluntary|volunteer) )?(service|work|experience)|volunteer(ing)?( experience| work)?|national( youth)? service( corps)?|nysc|awards?|honou?rs?|achievements?|accomplishments|publications?|research|interests|hobbies|memberships?|affiliations|activities|leadership|patents?|conferences?|presentations?|extracurricular)( (experience|activities|roles?|interests))?( ?(and|&|\/) ?(awards?|honou?rs?|achievements?|hobbies|interests|activities|service|affiliations|memberships?|recognition|leadership|publications?))*$|^professional (memberships?|affiliations|bodies)$|^(additional|other) information$/],
];

const MONTH = "(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)";
const DATE = `(?:(?:\\d{1,2}(?:st|nd|rd|th)?[ ,]+)?${MONTH}[.,']?[ ,]*'?(?:\\d{4}|\\d{2})|\\d{1,2}[/.-]\\d{4}|(?:19|20)\\d{2})`;
const NOW = "(?:present|current(?:ly)?|now|to date|till date|till now|date|ongoing|today)";
const RANGE = new RegExp(`\\(?\\b(${DATE})\\s*(?:-|–|—|−|to|until|till)\\s*(${DATE}|${NOW})\\b\\)?`, "i");
const SINGLE = new RegExp(`(?:^|[\\s(,|•–—-])\\(?(${DATE})\\)?[\\s.]*$`, "i");
const EMAIL = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/;
const PHONE = /(?:\+|\b00)?\(?\d[\d\s().-]{7,}\d/;
const LINKEDIN = /(?:https?:\/\/)?(?:[\w-]+\.)?linkedin\.com\/[\w\-/%.]+/i;
const URL_RE = /(?:https?:\/\/)?(?:www\.)?(?:[a-z0-9-]+\.)+(?:com|org|net|dev|io|me|app|co|ng|uk|ca|us|info|tech|ai|site|xyz|edu|gov|design|portfolio|github\.io)(?:\.[a-z]{2})?(?:\/[^\s|,]*)?/i;
const ROLE = /\b(engineer|manager|developer|nurse|accountant|officer|assistant|technician|consultant|analyst|intern|trainee|director|supervisor|lead|leader|teacher|tutor|lecturer|designer|architect|administrator|specialist|coordinator|executive|representative|associate|driver|pilot|mechanic|clerk|secretary|cashier|chef|auditor|scientist|researcher|editor|writer|head|chief|founder|owner|operator|planner|inspector|advis[eo]r|agent|programmer|instructor|apprentice|receptionist|attendant|physician|doctor|pharmacist|lawyer|solicitor|counsel|ceo|cto|president|vice)\b/i;
const STREET = /^(no\.? ?|plot |flat |block |suite |unit )?\d+[a-z]?,? .*\b(road|rd|street|st|avenue|ave|crescent|close|way|lane|drive|estate|boulevard|blvd|place|court|layout)\b/i;
const SCHOOL = /\b(university|college|school|institute|polytechnic|academy|centre|center|faculty|univ|ncat|seminary)\b/i;
const DEGREE = /\b(b\.?\s?sc|bachelors?|b\.?\s?eng|b\.?\s?a\b|b\.?\s?tech|masters?|m\.?\s?sc|m\.?\s?a\b|mba|m\.?\s?eng|ph\.?\s?d|doctorate|diploma|hnd|ond|nce|ssce|waec|wassce|neco|gcse|a-levels?|certificate|degree|associate|ll\.?b|mbbs|pgd|pgde)\b/i;

const key = (s: string) => {
  let t = s.replace(/[\t]+/g, " ").trim();
  t = closeUp(t);
  return t.replace(/[_]/g, " ").replace(/[^\p{L}&/ ]/gu, " ").replace(/\s+/g, " ").trim().toLowerCase();
};

/** Headings that can lose their word gaps when set in widely spaced capitals */
const RUN_TOGETHER = ["executive summary", "professional summary", "career summary", "career objective", "about me", "work experience", "professional experience", "employment history", "work history", "core competencies", "key skills", "technical skills", "professional skills", "key projects", "licences & ratings", "licenses & certifications", "volunteer experience", "personal details", "contact details"];

export const headingOf = (l: Pick<Line, "segs" | "text" | "bullet">): SectionKind | null => {
  if (l.bullet || l.segs[0].length > 45) return null;
  const k = key(l.segs[0]);
  if (!k || k.split(" ").length > 6) return null;
  const run = RUN_TOGETHER.find((h) => h.replace(/ /g, "") === k);
  if (run) return HEADINGS.find(([, re]) => re.test(run))?.[0] ?? null;
  return HEADINGS.find(([, re]) => re.test(k))?.[0] ?? null;
};

const caps = (s: string) => /\p{Lu}/u.test(s) && s === s.toUpperCase();
const tidyTitle = (s: string) => {
  let t = s.replace(/^[^\p{L}\d]+|[^\p{L}\d)]+$/gu, "").trim();
  t = closeUp(t);
  return caps(t) ? t[0] + t.slice(1).toLowerCase() : t;
};

const trimSep = (s: string) => s.replace(/^[\s|•·,;:–—-]+|[\s|•·,;:–—(-]+$/g, "").trim();
const isDateish = (s: string) => new RegExp(`^${DATE}$`, "i").test(s.trim());

const splitSections = (lines: Line[]): { header: Line[]; sections: Section[] } => {
  const known = lines.filter((l) => headingOf(l));
  const body = [...lines].map((l) => l.size).sort((a, b) => a - b)[Math.floor(lines.length / 2)] ?? 10;
  // Headings we don't know by name are recognised by looking like the ones we do
  const looks = known.length >= 2 ? { caps: known.every((l) => caps(l.segs[0])), bold: known.every((l) => l.bold), rail: known.filter((l) => l.segs.length > 1).length > known.length * 0.6 } : null;
  const similar = (l: Line) =>
    !!looks && !l.bullet && l.segs[0].length <= 40 && !/[\d@.:,|]/.test(l.segs[0]) && (!looks.bold || l.bold) &&
    known.some((h) => Math.abs(h.size - l.size) < 0.4 && Math.abs(h.x - l.x) < 6 || (!looks.rail && Math.abs(h.size - l.size) < 0.2)) &&
    (looks.rail ? l.segs.length > 1 && known.some((h) => Math.abs(h.x - l.x) < 3) : l.segs.length === 1 && (looks.caps ? caps(l.text) : l.size > body * 1.12));

  const header: Line[] = [];
  const sections: Section[] = [];
  let loose = true;
  lines.forEach((l) => {
    const kind = headingOf(l);
    // Text at the top of a column, before any heading, belongs with the name and title
    if (l.columnStart) loose = true;
    if (kind || (!loose && similar(l))) {
      loose = false;
      sections.push({ kind: kind ?? "custom", title: tidyTitle(l.segs[0]), lines: [] });
      // A heading in a left rail has the section's first line beside it
      if (l.segs.length > 1) {
        const segs = l.segs.slice(1);
        sections[sections.length - 1].lines.push({ ...l, segs, text: segs.join("\t"), x: l.xs?.[1] ?? l.x + 1, bold: true });
      }
    } else if (!loose) sections[sections.length - 1].lines.push(l);
    else header.push(l);
  });
  return { header, sections };
};

/** Tells an entry's title from the lines under it, by weight or else by size. Null when they all look alike. */
const titleTest = (lines: Line[]): ((l: Line) => boolean) | null => {
  const plain = lines.filter((l) => !l.bullet);
  if (plain.some((l) => l.bold) && lines.some((l) => !l.bold)) return (l) => l.bold && !l.bullet;
  const max = Math.max(...plain.map((l) => l.size)), min = Math.min(...plain.map((l) => l.size));
  return max - min > 0.35 ? (l) => !l.bullet && l.size > max - 0.2 : null;
};

/** Joins wrapped lines back into whole bullets and paragraphs. */
const joinWrapped = (lines: Line[], bulletFrom?: number): string[] => {
  const out: { text: string; bullet: boolean }[] = [];
  const widest = Math.max(0, ...lines.map((l) => l.end ?? 0));
  // A line wraps when the next word wouldn't have fitted on it
  const full = (l: Line, next: string) => !l.end || l.end + (next.split(" ")[0].length + 1) * l.size * 0.48 > (l.limit ?? widest);
  lines.forEach((l, i) => {
    const prev = lines[i - 1];
    const last = out[out.length - 1];
    const text = l.segs.join("  ");
    if (last && prev && !l.bullet) {
      const wraps = last.bullet
        ? l.x > 0 && (l.x > (lines.slice(0, i).reverse().find((p) => p.bullet)?.x ?? l.x) + 1 || /^[\p{Ll}\d(]/u.test(text) || full(prev, text))
        : l.x > 0 && (/^\p{Ll}/u.test(text) || full(prev, text));
      if (wraps) { last.text += (/[\p{L}]-$/u.test(last.text) ? "" : " ") + text; return; }
    }
    // Some PDFs draw their bullets instead of writing them, leaving only the indent
    out.push({ text, bullet: l.bullet || (bulletFrom !== undefined && l.x > bulletFrom + 7) });
  });
  return out.map((o) => (o.bullet ? `• ${o.text}` : o.text));
};
const paragraph = (lines: Line[], bulletFrom?: number) => joinWrapped(lines, bulletFrom).join("\n");

const takeDates = (text: string, anywhere = false) => {
  const r = RANGE.exec(text);
  if (r) {
    const current = new RegExp(`^${NOW}$`, "i").test(r[2]);
    return { rest: trimSep(text.replace(r[0], "\t")), startDate: r[1].trim(), endDate: current ? "" : r[2].trim(), current };
  }
  const s = SINGLE.exec(text);
  const loose = !s && anywhere ? new RegExp(`\\(?\\b(${DATE})\\)?`, "i").exec(text) : null;
  if (loose) return { rest: trimSep(text.replace(loose[0], "\t")), startDate: "", endDate: loose[1].trim(), current: false };
  return s ? { rest: trimSep(text.slice(0, s.index)), startDate: "", endDate: s[1].trim(), current: false } : null;
};

interface Entry { x: number; parts: string[]; startDate: string; endDate: string; current: boolean; body: Line[] }

/** Where an entry's text starts, looking past dates set in the left margin. */
const textX = (l: Line) => (l.xs && l.xs.length > 1 && takeDates(l.segs[0])?.rest === "" ? l.xs[1] : l.x);

/** Splits a section into entries, using the lines that carry dates as anchors. */
const datedEntries = (lines: Line[], allowSingle: boolean): { entries: Entry[]; before: Line[] } => {
  const short = (l: Line) => !l.bullet && l.text.length <= 120 && !/[.;]$/.test(l.text.replace(/\b(Inc|Ltd|Co|Plc|LLC|Sc|Eng|Tech)\.$/i, ""));
  const anchors = lines.flatMap((l, i) => {
    if (!short(l) || (i && lines[i - 1].bullet && l.x > lines[i - 1].x + 1 && /^\p{Ll}/u.test(l.text))) return [];
    return RANGE.test(l.text) || (allowSingle && takeDates(l.text, true)) ? [i] : [];
  });
  if (!anchors.length) return { entries: [], before: lines };

  // Every entry in a section is normally laid out like the first one
  let lead = 0;
  while (lead < Math.min(anchors[0], 2) && short(lines[anchors[0] - 1 - lead])) lead++;
  const starts = anchors.map((a, i) => {
    let s = a;
    const floor = i ? anchors[i - 1] + 1 : 0;
    while (s > floor && a - s < lead && short(lines[s - 1]) && !/^\p{Ll}/u.test(lines[s - 1].text)) s--;
    return s;
  });
  const entries = anchors.map((a, i): Entry => {
    const end = starts[i + 1] ?? lines.length;
    const dates = takeDates(lines[a].segs.join("\t"), allowSingle)!;
    const head = lines.slice(starts[i], a).flatMap((l) => l.segs);
    const parts = [...head, ...dates.rest.split("\t")].map(trimSep).filter(Boolean);
    let next = a + 1;
    const room = () => next < end && !(lines[a].x > 0 && lines[next].x > textX(lines[a]) + 7) && short(lines[next]) && lines[next].text.length <= 90 && !/^\p{Ll}/u.test(lines[next].text);
    const follows = () => lines[next + 1] === undefined || next + 1 >= end || lines[next + 1].bullet || !lines[next].bold || lines[a].bold;
    while (parts.length < 2 && room() && (!parts.length || follows())) parts.push(...lines[next++].segs);
    return { x: textX(lines[a]), parts, startDate: dates.startDate, endDate: dates.endDate, current: dates.current, body: lines.slice(next, end) };
  });
  return { entries, before: lines.slice(0, starts[0]) };
};

const splitParts = (parts: string[]): string[] => {
  const cut = parts.flatMap((p) => p.split(/\s+[|•·–—]\s+|\s+-\s+|\t/)).map(trimSep).filter(Boolean);
  if (cut.length === 1) {
    const at = /^(.+?)\s+(?:at|@)\s+(.+)$/.exec(cut[0]);
    if (at) return [at[1], at[2]];
    const c = cut[0].indexOf(", ");
    if (c > 0) return [cut[0].slice(0, c), cut[0].slice(c + 2)];
  }
  return cut;
};

const parseExperience = (lines: Line[]): { items: Item[]; left: Line[] } => {
  const { entries, before } = datedEntries(lines, false);
  if (!entries.length) return { items: lines.length ? [{ position: "", company: "", startDate: "", endDate: "", current: false, description: paragraph(lines) }] : [], left: [] };
  return {
    items: entries.map((e) => {
      const [first = "", second = "", ...more] = splitParts(e.parts);
      let position = first, company = second;
      if (company && ROLE.test(company) && !ROLE.test(position)) [position, company] = [company, position];
      else if (!company && position && !ROLE.test(position) && more.length === 0) [position, company] = ["", position];
      return { position, company: [company, ...more].filter(Boolean).join(", "), startDate: e.startDate, endDate: e.endDate, current: e.current, description: paragraph(e.body, e.x || undefined) };
    }),
    left: before,
  };
};

const GPA = /\b(?:c?gpa|grade)\s*:?\s*([\d.]+(?:\s*\/\s*[\d.]+)?)/i;

const parseEducation = (lines: Line[]): { items: Item[]; left: Line[] } => {
  let { entries, before } = datedEntries(lines, true);
  if (!entries.length) {
    // No dates: start a new entry at each school or degree that repeats
    const groups: Line[][] = [];
    lines.forEach((l) => {
      const g = groups[groups.length - 1];
      const has = (re: RegExp) => g?.some((x) => re.test(x.text));
      if (!g || (SCHOOL.test(l.text) && has(SCHOOL)) || (DEGREE.test(l.text) && has(DEGREE))) groups.push([l]);
      else g.push(l);
    });
    entries = groups.map((g) => ({ x: 0, parts: [], startDate: "", endDate: "", current: false, body: g }));
    before = [];
  }
  const left: Line[] = [...before];
  const items = entries.map((e) => {
    const all = [...e.parts, ...e.body.flatMap((l) => l.segs)];
    let gpa = "", school = "", degree = "", field = "";
    const rest: string[] = [];
    all.flatMap((t) => splitParts([t]).length > 1 && !/, /.test(t) ? splitParts([t]) : [t]).forEach((raw) => {
      let t = raw;
      const g = GPA.exec(t);
      if (g) { gpa = g[1].replace(/\s/g, ""); t = trimSep(t.replace(g[0], "")); }
      if (!t || isDateish(t)) return;
      const both = /^(.*?),\s+(.*)$/.exec(t);
      if (!degree && !school && both && DEGREE.test(t) && SCHOOL.test(t)) {
        const at = t.split(", ").findIndex((p) => SCHOOL.test(p));
        const p = t.split(", ");
        if (DEGREE.test(p[0]) && at > 0) { degree = p.slice(0, at).join(", "); school = p.slice(at).join(", "); return; }
        school = p.slice(0, p.findIndex((x) => DEGREE.test(x))).join(", "); degree = p.slice(p.findIndex((x) => DEGREE.test(x))).join(", "); return;
      }
      if (!school && SCHOOL.test(t) && !/^(b|m|ph|hnd|ond|diploma|bachelor|master)/i.test(t)) school = t;
      else if (!degree && DEGREE.test(t)) degree = t;
      else if (!degree && !school && !SCHOOL.test(all.join(" "))) degree = t;
      else rest.push(t);
    });
    if (!school && rest.length) school = rest.shift()!;
    const m = /^(.*?)\s+in\s+(.+)$/i.exec(degree) ?? /^([^,(]+),\s+(.+)$/.exec(degree) ?? /^((?:b|m)\.?\s?(?:sc|eng|a|tech|ed)\.?(?:\s?\(hons?\))?|mba|hnd|ond|nce|ph\.?d\.?)\s+(.+)$/i.exec(degree);
    if (m) [degree, field] = [m[1], m[2]];
    else if (degree && rest.length && rest[0].length < 50 && !/class|division|distinction|merit/i.test(rest[0])) field = rest.shift()!;
    const honours = rest.findIndex((t) => /\b(class|division|distinction|merit|honou?rs)\b/i.test(t));
    if (honours >= 0) { const h = rest.splice(honours, 1)[0]; if (field) field += ` (${h.replace(/^\(|\)$/g, "")})`; else degree += ` (${h.replace(/^\(|\)$/g, "")})`; }
    if (rest.length) left.push(...rest.map((t) => ({ segs: [t], text: t, x: 0, size: 10, bold: false, bullet: true })));
    return { school, degree, field, startDate: e.startDate, endDate: e.current ? "Present" : e.endDate, gpa };
  });
  return { items: items.filter((i) => i.school || i.degree), left };
};

const LEVEL = /\b(native|mother tongue|bilingual|fluent|proficient|professional|advanced|intermediate|conversational|basic|elementary|beginner|good|excellent|[abc][12])\b/i;
const splitList = (s: string) => s.split(/[,;•·|\t]|\s{2,}|\s\/\s/).map((t) => trimSep(t.replace(/^[[(]+|[\])]+$/g, ""))).filter(Boolean);

const parseSkills = (lines: Line[]): Item[] => {
  const out: Item[] = [];
  // A comma-separated list that wraps carries on from the line before
  const joined: string[] = [];
  lines.forEach((l, i) => {
    const prev = lines[i - 1];
    if (prev && !l.bullet && !l.text.includes(":") && /[,;•·|]\s*$/.test(prev.text)) joined[joined.length - 1] += ` ${l.text}`;
    else if (prev && !l.bullet && l.segs.length === 1 && !l.text.includes(":") && l.x > 0 && (joined[joined.length - 1].match(/[,•]/g)?.length ?? 0) >= 2 && /[,•]/.test(l.text)) joined[joined.length - 1] += ` ${l.text}`;
    else joined.push(l.text);
  });
  joined.forEach((t) => {
    const g = /^([^:]{2,40}):\s*(.+)$/.exec(t);
    splitList(g ? g[2] : t).forEach((name) => {
      const n = name.replace(/\s*[–-]?\s*\(?\d{1,3}\s?%\)?$/, "").replace(/^(and|&) /i, "").replace(/\.$/, "").trim();
      if (n && !/^\d+$/.test(n)) out.push({ name: n, category: g ? trimSep(g[1]) : "", level: 3 });
    });
  });
  return out.filter((s, i) => out.findIndex((x) => String(x.name).toLowerCase() === String(s.name).toLowerCase()) === i);
};

const parseLanguages = (lines: Line[]): Item[] =>
  lines.flatMap((l) => l.text.split(/[,;•|\t]/)).map((t) => t.trim()).filter(Boolean).map((t) => {
    const lv = LEVEL.exec(t);
    const name = trimSep((lv ? t.slice(0, lv.index) : t).replace(/[(:]\s*$/, ""));
    const level = lv ? trimSep(t.slice(lv.index).replace(/[)]/g, "")) : "";
    return { name: name || t, level: level ? level[0].toUpperCase() + level.slice(1) : "" };
  });

const DETAIL = /^\(?(no\b|no\.|number|#|id\b|ratings?\b|type ratings?\b|valid|expir|issued|credential|licen[cs]e (no|number)|https?:|www\.|categor)/i;

/** Groups lines into credentials: a bold line, or any line when nothing is bold, starts a new one. */
const credentialGroups = (lines: Line[]): Line[][] => {
  const isTitle = titleTest(lines);
  const groups: Line[][] = [];
  lines.forEach((l, i) => {
    const wraps = i > 0 && lines[i - 1].bullet && !l.bullet && l.x > lines[i - 1].x + 1;
    if (!groups.length || (!DETAIL.test(l.text) && !wraps && (isTitle ? isTitle(l) : true))) groups.push([l]);
    else groups[groups.length - 1].push(l);
  });
  return groups;
};

const parseCredentials = (lines: Line[]) =>
  credentialGroups(lines).map((g) => {
    let number = "", ratings = "", expiry = "", date = "", url = "";
    const parts: string[] = [];
    g.flatMap((l) => l.segs).forEach((seg) => {
      let t = seg;
      const eat = (re: RegExp, set: (m: RegExpExecArray) => void) => { const m = re.exec(t); if (m) { set(m); t = trimSep(t.replace(m[0], "\t").replace(/\(\s*\)/g, "").replace(/[,;]\s*\t/g, "\t")); } };
      eat(new RegExp(`\\(?\\b(?:valid(?: to| until| till)?|expir\\w*(?: date)?|expires)\\s*:?\\s*(${DATE})\\)?`, "i"), (m) => (expiry = m[1]));
      eat(/\b(?:licen[cs]e |credential |certificate )?(?:no\.?|number|id|#)\s*[:.]?\s*((?:[A-Z]{2,}[ /.-])?[A-Z\d][\w\-/.]*\d[\w\-/.]*|[A-Z]{3,}[\w\-/.]*)/i, (m) => (number = m[1]));
      eat(/\b(?:type )?ratings?\s*:\s*(.+)$/i, (m) => (ratings = trimSep(m[1])));
      eat(/https?:\/\/\S+|www\.\S+/i, (m) => (url = m[0]));
      const d = takeDates(t);
      if (d) { date = d.endDate || d.startDate; t = d.rest; }
      parts.push(...t.split(/\s+[|•·–—]\s+|\s+-\s+|\t/).map(trimSep).filter(Boolean));
    });
    if (parts.length === 1 && /, /.test(parts[0])) {
      const c = parts[0].lastIndexOf(", ");
      if (parts[0].length - c < 40) parts.splice(0, 1, parts[0].slice(0, c), parts[0].slice(c + 2));
    }
    const [name = "", ...issuer] = parts;
    return { name, issuer: issuer.join(", "), date, number, ratings, expiry, url };
  }).filter((c) => c.name || c.number || c.ratings);

const parseProjects = (lines: Line[]): Item[] => {
  const isTitle = titleTest(lines);
  const groups: Line[][] = [];
  lines.forEach((l, i) => {
    const prev = lines[i - 1];
    const title = !l.bullet && l.text.length <= 100 && (isTitle ? isTitle(l) : !prev || (prev.bullet && !(l.x > prev.x + 1)));
    if (!groups.length || title) groups.push([l]);
    else groups[groups.length - 1].push(l);
  });
  if (!isTitle && groups.length === 1 && lines.every((l) => l.bullet)) return joinWrapped(lines).map((t) => ({ name: t.replace(/^• /, "").split(/ [–—-] |: /)[0], description: t.replace(/^• /, "").split(/ [–—-] |: /).slice(1).join(" - "), url: "", technologies: "" }));
  return groups.map(([head, ...body]) => {
    let url = "", technologies = "";
    const segs = head.segs.filter((s) => { if (!url && URL_RE.test(s) && !/\s/.test(s)) { url = s; return false; } return true; });
    const rest = body.filter((l) => {
      const t = /^\[?(?:technolog(?:y|ies)(?: used)?|tech(?: stack)?|stack|tools(?: used)?|built with)\s*:\s*(.+?)\]?$/i.exec(l.text);
      if (t) { technologies = t[1]; return false; }
      if (!url && !/\s/.test(l.text) && URL_RE.test(l.text)) { url = l.text; return false; }
      return true;
    });
    const [name, ...inline] = segs.join(" ").split(/ [–—-] /);
    const tools = /\s*(?:tools|technologies|stack|built with)\s*:\s*(.+?)\.?$/i.exec(inline.join(" - "));
    if (tools && !technologies) { technologies = tools[1]; inline.splice(0, inline.length, inline.join(" - ").replace(tools[0], "")); }
    return { name: trimSep(name), description: [inline.join(" - "), paragraph(rest)].filter(Boolean).join("\n"), url, technologies };
  }).filter((p) => p.name || p.description);
};

const parseReferences = (input: Line[]): { items: Item[]; left: Line[] } => {
  if (/(available|provided|furnished).*(request|demand)/i.test(input.map((l) => l.text).join(" "))) return { items: [], left: input };
  // References are often set side by side
  const paired = input.filter((l) => l.segs.length === 2).length >= 1 && input[0]?.segs.length === 2 && !input[0].segs.some((s) => EMAIL.test(s));
  const split = (i: number) => input.flatMap((l) => (l.segs[i] ? [{ ...l, segs: [l.segs[i]], text: l.segs[i] }] : []));
  const groups: Line[][] = [];
  (paired ? [split(0), split(1)] : [input]).forEach((lines) => {
    const isTitle = titleTest(lines);
    lines.forEach((l, i) => {
      const prev = lines[i - 1];
      const contactBefore = !isTitle && prev && (EMAIL.test(prev.text) || PHONE.test(prev.text)) && !EMAIL.test(l.text) && !PHONE.test(l.text);
      if (!prev || isTitle?.(l) || contactBefore) groups.push([l]);
      else groups[groups.length - 1].push(l);
    });
  });
  return {
    left: [],
    items: groups.map((g) => {
      let email = "", phone = "";
      const rest = g.flatMap((l) => l.segs.flatMap((s) => s.split(/\s+\|\s+/))).map((s) => {
        let t = s;
        const e = EMAIL.exec(t); if (e) { email = e[0]; t = t.replace(e[0], ""); }
        const p = PHONE.exec(t); if (p) { phone = p[0].trim(); t = t.replace(p[0], ""); }
        return trimSep(t.replace(/\b(e-?mail|phone|tel|mobile)\s*:?/gi, ""));
      }).filter(Boolean);
      const [first = "", ...more] = rest;
      const [name, ...inline] = first.split(", ");
      const [title = "", ...company] = (inline.length ? inline.join(", ") : more.shift() ?? "").split(", ");
      return { name, title, company: company.join(", "), email, phone, relationship: more.join(", ") };
    }).filter((r) => r.name),
  };
};

const parseHeader = (header: Line[], contact: Line[]) => {
  const p = { name: "", title: "", email: "", phone: "", location: "", website: "", linkedin: "", summary: "" };
  const isContact = (s: string) => EMAIL.test(s) || LINKEDIN.test(s) || (PHONE.test(s) && !RANGE.test(s)) || /^(address|location|phone|tel|mobile|email|e-mail|website|linkedin|date of birth|nationality|gender|sex|marital status)\b/i.test(s);
  const nameLike = (l: Line) => {
    const first = l.segs[0] ?? "";
    const words = first.split(/\s+/);
    return !isContact(first) && !/\d|[@:/]|, \p{Lu}\p{Ll}/u.test(first) && words.length >= 1 && words.length <= 6 && /^\p{Lu}/u.test(first) && !/^(curriculum vitae|resume|résumé|cv)$/i.test(first);
  };
  const pool = [...header, ...contact];
  const named = pool.map((l) => /^(?:full )?name\s*:\s*(.+)$/i.exec(l.text)).find(Boolean);
  const top = header.slice(0, 12).filter(nameLike);
  const nameLine = named ? undefined : [...top].sort((a, b) => b.size - a.size)[0];
  if (named) p.name = named[1].trim();
  else if (nameLine) {
    p.name = nameLine.segs[0];
    // A long name set in large type can take two lines
    const next = header[header.indexOf(nameLine) + 1];
    if (next && nameLike(next) && Math.abs(next.size - nameLine.size) < 0.3 && nameLine.size > 13 && p.name.split(" ").length < 3) { p.name += ` ${next.text}`; next.segs = []; }
  }
  if (caps(p.name)) p.name = p.name.toLowerCase().replace(/(^|[\s'-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase());

  const left: string[] = [];
  let titleOpen = true;
  pool.forEach((l) => {
    const segs = l === nameLine ? l.segs.slice(1) : l.segs;
    const inHeader = header.includes(l);
    segs.flatMap((s) => s.split(/\s*[|•·◆⋅]\s*|\s{2,}/)).forEach((raw) => {
      let s = raw.trim();
      const take = (re: RegExp, k: "email" | "linkedin" | "phone" | "website") => {
        const m = re.exec(s);
        if (m) { if (!p[k]) p[k] = m[0].trim(); s = s.replace(m[0], " ").trim(); }
      };
      if (/^(?:full )?name\s*:/i.test(s) || /^(curriculum vitae|resume|résumé|cv)$/i.test(s)) return;
      take(EMAIL, "email");
      take(LINKEDIN, "linkedin");
      if (!/date of birth|\bdob\b/i.test(s)) take(PHONE, "phone");
      take(URL_RE, "website");
      const labelled = /^(address|location|city|residence)\s*:?\s*/i.exec(s);
      s = trimSep(s.replace(/^(address|location|city|residence|phone( number)?|tel(ephone)?|mobile|cell|e-?mail|website|web|portfolio|linkedin|github|contact)\b\s*:?/i, ""));
      if (!s || s.length < 2) return;
      const place = labelled || STREET.test(s) || (/^[\p{L} .'’-]+,\s*[\p{L} .'’-]+(,\s*[\p{L} .'’-]+)?$/u.test(s) && s.length < 60 && !ROLE.test(s));
      if (place && !p.location) { p.location = s; return; }
      if (inHeader && titleOpen && !p.title && s.length <= 90 && !/[.!?]$/.test(s) && !/\d{3,}/.test(s) && !/:/.test(s)) { p.title = s; return; }
      if (p.title) titleOpen = false;
      if (!p.location && contact.includes(l) && s.length < 60 && !/:/.test(s)) { p.location = s; return; }
      left.push(s);
    });
  });
  // An untitled opening paragraph is the summary
  const prose = left.filter((s) => s.length > 45);
  if (prose.length) p.summary = left.filter((s) => s.length > 30 || /[.,]$/.test(s) || prose.includes(s)).join(" ");
  const kept = p.summary ? left.filter((s) => !p.summary.includes(s)) : left;
  return { personal: p, left: kept };
};

export const parseLines = (lines: Line[]): Record<string, unknown> => {
  const { header, sections } = splitSections(lines);
  const of = (k: SectionKind) => sections.filter((s) => s.kind === k).flatMap((s) => s.lines);
  const { personal, left } = parseHeader(header, of("contact"));
  const summary = paragraph(of("summary"));
  if (summary) {
    if (personal.summary) left.push(personal.summary);
    personal.summary = summary;
  }

  const experience = parseExperience(of("experience"));
  const education = parseEducation(of("education"));
  const references = parseReferences(of("references"));
  const licences = parseCredentials(of("licences")).map((c) => ({ name: c.name, authority: c.issuer, number: c.number, ratings: c.ratings, expiry: c.expiry || c.date }));
  const certifications = parseCredentials(of("certifications")).map((c) => ({ name: c.name, issuer: [c.issuer, c.ratings].filter(Boolean).join(", "), date: c.date || c.expiry, credentialId: c.number, url: c.url }));

  const custom = sections.filter((s) => s.kind === "custom" && s.lines.length).map((s) => ({ title: s.title, text: paragraph(s.lines) }));
  if (references.left.length) custom.push({ title: "References", text: paragraph(references.left) });
  const spare = [...left, ...joinWrapped([...experience.left, ...education.left])].map((s) => s.replace(/^• /, "")).filter((s) => s.length > 1);
  if (spare.length) custom.push({ title: "Other details", text: spare.map((s) => `• ${s}`).join("\n") });

  return {
    personal, experience: experience.items, education: education.items, skills: parseSkills(of("skills")), projects: parseProjects(of("projects")),
    certifications, licences, languages: parseLanguages(of("languages")), references: references.items, custom,
  };
};
