/** Removes characters that Windows, macOS or phones reject in file names. */
export const safeFilename = (s: string): string => s.replace(/[\\/:*?"<>|\n\r\t]+/g, " ").replace(/\s+/g, " ").trim() || "Resume";
