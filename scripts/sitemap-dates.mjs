/** Use actual page dates; omit invalid or not-yet-reached editorial dates. */
export function eligibleLastmod(value, now = new Date()) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const date = new Date(value + "T00:00:00.000Z");
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) return undefined;
  if (!Number.isFinite(now.getTime())) return undefined;
  return value <= now.toISOString().slice(0, 10) ? value : undefined;
}

