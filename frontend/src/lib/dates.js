// Use-by dates are plain local calendar days, written YYYY-MM-DD.

const DAY = 24 * 60 * 60 * 1000;

const pad = (n) => String(n).padStart(2, '0');

export function toDay(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// UTC midnight keeps the maths clear of daylight saving changes. NaN if the day does not exist.
function toTime(day) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return NaN;
  const time = Date.parse(`${day}T00:00:00Z`);
  return !Number.isNaN(time) && new Date(time).toISOString().startsWith(day) ? time : NaN;
}

export const isDay = (value) => typeof value === 'string' && !Number.isNaN(toTime(value));

export const addDays = (day, count) => new Date(toTime(day) + count * DAY).toISOString().slice(0, 10);

export const daysBetween = (from, to) => Math.round((toTime(to) - toTime(from)) / DAY);
