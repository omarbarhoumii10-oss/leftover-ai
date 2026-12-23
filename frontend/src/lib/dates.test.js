import { expect, test } from 'vitest';
import { addDays, daysBetween, isDay, toDay } from './dates.js';

test('uses the local calendar day, even just before midnight', () => {
  expect(toDay(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
});

test('adds and counts days across months, years and clock changes', () => {
  expect(addDays('2026-12-30', 3)).toBe('2027-01-02');
  expect(daysBetween('2026-12-30', '2027-01-02')).toBe(3);
  expect(daysBetween('2026-03-28', '2026-03-30')).toBe(2);
  expect(daysBetween('2026-05-02', '2026-05-01')).toBe(-1);
});

test('rejects days that do not exist', () => {
  expect(isDay('2026-02-28')).toBe(true);
  for (const value of ['2026-02-30', '2026-13-01', 'soon', '', null, undefined]) expect(isDay(value)).toBe(false);
});
