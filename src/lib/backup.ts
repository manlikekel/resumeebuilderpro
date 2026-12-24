import { SavedResume, clean, listResumes, writeAll } from "@/lib/resumeLibrary";
import { newId } from "@/lib/id";

const KIND = "resume-builder-backup";

export const makeBackup = () => JSON.stringify({ kind: KIND, version: 1, savedAt: new Date().toISOString(), resumes: listResumes() }, null, 1);

const content = ({ updatedAt: _u, ...r }: SavedResume) => JSON.stringify(r);

/** Adds the resumes from a backup. Nothing already in the browser is replaced. */
export const restoreBackup = (text: string): { added: number; same: number } => {
  let parsed: { kind?: unknown; resumes?: unknown };
  try { parsed = JSON.parse(text); } catch { throw new Error("That isn't a resume backup file."); }
  if (parsed?.kind !== KIND || !Array.isArray(parsed.resumes)) throw new Error("That isn't a resume backup file.");

  const existing = listResumes();
  const added: SavedResume[] = [];
  let same = 0;
  for (const raw of parsed.resumes) {
    if (!raw || typeof raw !== "object") continue;
    const r = clean(raw as Partial<SavedResume>);
    if ([...existing, ...added].some((x) => content({ ...x, id: "" }) === content({ ...r, id: "" }))) { same++; continue; }
    const clash = [...existing, ...added].some((x) => x.id === r.id);
    added.push(clash ? { ...r, id: newId(), name: `${r.name} (from backup)` } : r);
  }
  if (added.length && !writeAll([...existing, ...added])) throw new Error("There isn't enough browser storage to restore this backup.");
  return { added: added.length, same };
};
