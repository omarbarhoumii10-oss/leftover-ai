import { expect, test } from 'vitest';
import { potMessage } from './pot.js';

test('the message follows the pot', () => {
  expect(potMessage(0, ['Eggs']).title).toBe('Drop it all in');
  expect(potMessage(1, ['Eggs', 'Rice'])).toEqual({ title: 'Keep them coming', text: 'One in the pot. Two to go.' });
  expect(potMessage(4, ['Tomatoes'])).toEqual({
    title: 'One more and it’s dinner',
    text: 'Four in the pot. Drop the tomatoes in to finish it off.',
  });
  expect(potMessage(12, ['A', 'B']).text).toBe('12 in the pot. Two to go.');
  expect(potMessage(5, []).title).toBe('That smells like dinner');
});
