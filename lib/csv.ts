export function parseCsv(text: string): string[][] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => line.split(",").map((cell) => cell.trim().replace(/^"|"$/g, "")));
}

export function findColumn(header: string[], ...candidates: string[]): number {
  const normalized = header.map((h) => h.toLowerCase().trim());
  for (const candidate of candidates) {
    const index = normalized.findIndex((h) => h.includes(candidate));
    if (index !== -1) return index;
  }
  return -1;
}
