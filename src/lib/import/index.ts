import { ResumeData } from "@/types/resume";
import { normalizeResume } from "@/lib/normalizeResume";
import { parseLines } from "./parseLines";

/** The file holds no readable text, usually because it is a scan or photo. */
export class NoTextError extends Error {}

/** Reads a PDF or Word resume on the user's device. Nothing is sent anywhere. */
export const importResume = async (file: File): Promise<ResumeData> => {
  const data = await file.arrayBuffer();
  const lines = /\.pdf$/i.test(file.name) ? await (await import("./readPdf")).readPdf(data) : await (await import("./readDocx")).readDocx(data);
  if (lines.reduce((n, l) => n + l.text.length, 0) < 60) throw new NoTextError("There's no text to read in that file. It's probably a scan or a photo.");
  return normalizeResume(parseLines(lines));
};
