import { expect, test } from 'vitest';
import { freshness } from './freshness.js';

test.each([
  [-1, 'Past its date', 'expired'],
  [0, 'Use today', 'today'],
  [1, 'Tomorrow', 'soon'],
  [2, '2 days', 'fine'],
  [6, '6 days', 'fine'],
  [7, '1 week', 'fine'],
  [13, '1 week', 'fine'],
  [14, '2 weeks', 'fine'],
  [59, '8 weeks', 'fine'],
  [60, 'Months', 'fine'],
])('%i days left reads "%s"', (days, label, level) => {
  expect(freshness(days)).toEqual({ label, level });
});
