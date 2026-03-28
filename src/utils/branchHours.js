const DAY_KEYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

/**
 * @param {Record<string, string>} hours
 * @param {Record<string, string>} dayLabels from `t.branches.days`
 */
export function buildHoursRows(hours, dayLabels) {
  return DAY_KEYS.map((key) => ({
    key,
    day: dayLabels[key] ?? key,
    range: hours[key] ?? '',
  }));
}
