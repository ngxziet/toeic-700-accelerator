// Date helpers that use the user's LOCAL calendar day.
// (toISOString() is UTC — in Vietnam (UTC+7) anything before 7am would be
// counted as the previous day.)

export const toDateKey = (d: Date = new Date()): string => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export const parseDateKey = (key: string): Date => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
};

export const addDays = (d: Date, days: number): Date => {
  const copy = new Date(d);
  copy.setDate(copy.getDate() + days);
  return copy;
};

/** Whole calendar days from today until `key` (negative if in the past). */
export const daysUntil = (key: string): number => {
  const today = parseDateKey(toDateKey());
  const target = parseDateKey(key);
  return Math.round((target.getTime() - today.getTime()) / 86_400_000);
};
