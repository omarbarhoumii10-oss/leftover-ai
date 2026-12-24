import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readSteps, splitSteps, statedMinutes } from '../src/recipes/steps.js';

test('labels and empty lines are not steps', () => {
  assert.deepEqual(splitSteps('step 1\r\nChop the onion.\r\n\r\nSTEP 2: Fry it.\n3. Serve.\n4\n'), [
    'Chop the onion.',
    'Fry it.',
    'Serve.',
  ]);
  assert.deepEqual(splitSteps('2 tbsp oil go in.'), ['2 tbsp oil go in.']);
  assert.deepEqual(splitSteps(null), []);
});

test('a heading goes with the step that follows', () => {
  assert.deepEqual(splitSteps('For the sauce:\nMix it all.'), ['For the sauce: Mix it all.']);
});

test('a long paragraph is cut between sentences', () => {
  const sentence = 'Stir the onions slowly in the hot pan until they are soft and golden all over.';
  const steps = splitSteps(Array(5).fill(sentence).join(' '));
  assert.equal(steps.length, 3);
  assert.ok(steps.every((s) => s.endsWith('.')));
});

const TIMES = [
  ['Fry for 5 mins.', 5],
  ['Bubble for 8-10 mins until thick.', 10],
  ['Bake for 1 hour 30 minutes.', 90],
  ['Rest 1½ hours.', 90],
  ['Cook for half an hour, then fry for a minute.', 31],
  ['Cook 30 seconds - 1 minute.', 1],
  ['Grill for 2 mins on each side.', 4],
  ['Leave for 12 hrs, or ideally 24 hrs.', 1440],
  ['Simmer 20 minutes, stirring every 5 minutes.', 20],
  ['Marinate overnight.', 480],
  ['Add a second leaf.', null],
  ['Keeps for 2 hours. Can be frozen for 30 minutes.', null],
  ['Heat the oven to 180C.', null],
];
for (const [text, minutes] of TIMES) {
  test(`"${text}" takes ${minutes}`, () => assert.equal(statedMinutes(text), minutes));
}

test('a missing time is estimated and marked', () => {
  assert.deepEqual(readSteps('Bake until golden.\nRest for 10 minutes.'), [
    { text: 'Bake until golden.', minutes: 15, estimated: true },
    { text: 'Rest for 10 minutes.', minutes: 10, estimated: false },
  ]);
});
