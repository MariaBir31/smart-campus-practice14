// Presentation helpers for user-facing text. No booking rules here.

/** Human-readable length, e.g. 121 -> "2 h 1 min", 120 -> "2 h", 45 -> "45 min". */
export function formatDuration(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}
