export function parseDate(d) {
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) {
    return null;
  }
  return dt;
}

export function daysBetween(start, end) {
  const oneDayMs = 24 * 60 * 60 * 1000;
  const diff = Math.ceil((end - start) / oneDayMs);
  return diff > 0 ? diff : 0;
}
