import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { createApp } from '../src/app.js';
import { createGemini } from '../src/recipes/gemini.js';

// No test here touches the network or needs a real key.
const KEY = 'AQ.fake-key-for-tests';
const tomato = { kind: 'tomato', name: 'Tomato', amount: 2, unit: 'piece', daysLeft: 0 };
const rice = { kind: 'rice', name: 'Cooked rice', amount: 1, unit: 'bowl', daysLeft: 1 };
const onion = { kind: 'onion', name: 'Onion', amount: 1, unit: 'piece', daysLeft: 5 };
const POT = [tomato, rice, onion];

const step = (uses, changes) => ({ title: 'Cook', text: 'Fry on medium heat.', doneWhen: 'It is golden.', minutes: 4, uses, ...changes });
const ANSWER = {
  notFood: [],
  name: 'Tomato rice',
  ingredients: [{ key: 'tomato', amount: 2 }, { key: 'rice', amount: 0.5 }],
  basics: [{ name: 'oil', quantity: '1 tablespoon' }],
  look: 'skillet',
  eggs: 'none',
  steps: [step(['tomato']), step(['rice']), step([], { minutes: 2 })],
};

const reply = (answer, finishReason = 'STOP') => ({
  ok: true,
  status: 200,
  json: async () => ({
    candidates: [{ finishReason, content: { parts: [{ text: typeof answer === 'string' ? answer : JSON.stringify(answer) }] } }],
  }),
});
const refusal = (status, reason) => ({
  ok: false,
  status,
  json: async () => ({ error: { message: `refused ${KEY}`, details: reason ? [{ reason }] : [] } }),
});

// Answers with each reply in turn, and remembers the requests.
function fake(...replies) {
  const calls = [];
  const fetch = async (url, options) => {
    calls.push({ url, ...options, body: JSON.parse(options.body) });
    const next = replies[Math.min(calls.length, replies.length) - 1];
    if (next instanceof Error) throw next;
    return next;
  };
  return { calls, fetch, gemini: createGemini({ apiKey: KEY, fetch }) };
}

const fails = (gemini, code, foods = POT) => assert.rejects(gemini.recipe(foods), (error) => {
  assert.equal(error.code, code);
  assert.ok(!`${error.message} ${error.stack}`.includes(KEY));
  return true;
});

test('the answer becomes a recipe like those of TheMealDB', async () => {
  const recipe = await fake(reply(ANSWER)).gemini.recipe(POT);
  assert.deepEqual(recipe, {
    id: 'ai',
    name: 'Tomato rice',
    source: 'Gemini',
    url: null,
    urgent: 9,
    priority: 9 / 11,
    uses: ['tomato', 'rice'],
    missing: 0,
    noShopping: true,
    ingredients: [
      { name: 'Tomato', measure: '2', kind: 'tomato', basic: false, enough: true },
      { name: 'Cooked rice', measure: '1/2 bowl', kind: 'rice', basic: false, enough: true },
      { name: 'Oil', measure: '1 tablespoon', kind: null, basic: true },
    ],
    steps: ANSWER.steps.map((s) => ({ ...s, estimated: true })),
    minutes: 10,
    look: 'skillet',
    eggs: 'none',
    estimated: true,
  });
});

test('the request imposes the format and keeps the key in a header', async () => {
  const { calls, gemini } = fake(reply(ANSWER));
  await gemini.recipe(POT);
  const [{ url, headers, body }] = calls;
  assert.equal(headers['x-goog-api-key'], KEY);
  assert.ok(!url.includes(KEY) && !JSON.stringify(body).includes(KEY));
  assert.equal(body.generationConfig.responseMimeType, 'application/json');
  assert.deepEqual(body.generationConfig.responseJsonSchema.properties.ingredients.items.properties.key.enum, ['tomato', 'rice', 'onion']);
  assert.deepEqual(JSON.parse(body.contents[0].parts[0].text).foods[0], { key: 'tomato', name: 'Tomato', amount: 2, unit: 'piece', daysLeft: 0 });
});

test('a strange look does not spoil a good recipe', async () => {
  const recipe = await fake(reply({ ...ANSWER, look: 'volcano', eggs: undefined })).gemini.recipe(POT);
  assert.deepEqual([recipe.name, recipe.look, recipe.eggs], ['Tomato rice', null, null]);
});

test('the same food bought twice keeps two dates', async () => {
  const { calls, gemini } = fake(reply({
    ...ANSWER,
    name: 'Tomato stew',
    ingredients: [{ key: 'tomato', amount: 2 }, { key: 'tomato 2', amount: 1 }],
    steps: [step(['tomato']), step(['tomato 2']), step([])],
  }));
  const recipe = await gemini.recipe([tomato, { ...tomato, amount: 1, daysLeft: 4 }]);
  assert.deepEqual(recipe.uses, ['tomato']);
  assert.deepEqual(JSON.parse(calls[0].body.contents[0].parts[0].text).foods.map((f) => f.key), ['tomato', 'tomato 2']);
});

test('one pot asks Gemini once, until the next day', async () => {
  let time = 0;
  const { calls, fetch } = fake(reply(ANSWER));
  const gemini = createGemini({ apiKey: KEY, fetch, now: () => time });
  await Promise.all([gemini.recipe(POT), gemini.recipe([onion, rice, tomato])]);
  assert.equal(calls.length, 1);
  time += 25 * 60 * 60 * 1000;
  await gemini.recipe(POT);
  assert.equal(calls.length, 2);
});

beforeEach((t) => t.mock.method(console, 'error', () => {}));

test('a model that fails is replaced once by the spare one', async () => {
  const first = fake(refusal(503), reply(ANSWER));
  assert.equal((await first.gemini.recipe(POT)).name, 'Tomato rice');
  assert.match(first.calls[1].url, /gemini-3\.5-flash-lite:/);
  for (const failure of [refusal(429), reply('oops'), new TypeError('fetch failed')]) {
    assert.equal((await fake(failure, reply(ANSWER)).gemini.recipe(POT)).name, 'Tomato rice');
  }
  const second = fake(refusal(503));
  await fails(second.gemini, 'ai-busy');
  assert.equal(second.calls.length, 2);
  const refused = fake(refusal(403));
  await fails(refused.gemini, 'ai-key');
  assert.equal(refused.calls.length, 1);
});

test('each failure has its own code, and is not kept', async () => {
  await fails(createGemini({ fetch: () => assert.fail('no key, no call') }), 'ai-off');
  await fails(fake(refusal(429)).gemini, 'ai-quota');
  await fails(fake(refusal(403)).gemini, 'ai-key');
  await fails(fake(refusal(400, 'API_KEY_INVALID')).gemini, 'ai-key');
  await fails(fake(refusal(500)).gemini, 'ai-unavailable');
  await fails(fake(new TypeError(`fetch failed ${KEY}`)).gemini, 'ai-unavailable');
  const { calls, gemini } = fake(refusal(429), refusal(429), reply(ANSWER));
  await fails(gemini, 'ai-quota');
  assert.equal((await gemini.recipe(POT)).name, 'Tomato rice');
  assert.equal(calls.length, 3);
});

test('a silent Gemini is given up after the time limit', async () => {
  const silent = (url, { signal }) => new Promise((resolve, reject) => {
    // Keeps the test alive: the timer of AbortSignal.timeout does not.
    const alive = setTimeout(resolve, 5000);
    signal.addEventListener('abort', () => {
      clearTimeout(alive);
      reject(signal.reason);
    });
  });
  await fails(createGemini({ apiKey: KEY, fetch: silent, timeouts: [20, 20] }), 'ai-timeout');
  const hangsOnce = (url, options) => (url.includes('lite') ? reply(ANSWER) : silent(url, options));
  const gemini = createGemini({ apiKey: KEY, fetch: hangsOnce, timeouts: [20, 1000] });
  assert.equal((await gemini.recipe(POT)).name, 'Tomato rice');
});

const BAD = {
  'not JSON': 'Here is your recipe!',
  'an empty answer': 'null',
  'no name': { ...ANSWER, name: ' ' },
  'an ingredient that is not in the pot': { ...ANSWER, ingredients: [...ANSWER.ingredients, { key: 'cream', amount: 1 }] },
  'a basic that is not one': { ...ANSWER, basics: [{ name: 'soy sauce', quantity: '1 tsp' }] },
  'more food than there is': { ...ANSWER, ingredients: [{ key: 'tomato', amount: 3 }, { key: 'rice', amount: 1 }] },
  'urgent food left out': { ...ANSWER, ingredients: [{ key: 'tomato', amount: 2 }], steps: [step(['tomato']), step([]), step([])] },
  'an ingredient that no step uses': { ...ANSWER, steps: [step(['tomato']), step([]), step([])] },
  'a step that asks for cream': { ...ANSWER, steps: [step(['tomato', 'rice'], { text: 'Stir in a splash of cream.' }), step([]), step([])] },
  'a step with an onion that is in the pot but not in the recipe': { ...ANSWER, steps: [step(['tomato', 'rice'], { text: 'Fry the onion.' }), step([]), step([])] },
  'too few steps': { ...ANSWER, steps: [step(['tomato', 'rice'])] },
  'an empty step': { ...ANSWER, steps: [step(['tomato', 'rice'], { text: '' }), step([]), step([])] },
  'an impossible time': { ...ANSWER, steps: [step(['tomato', 'rice'], { minutes: 0 }), step([]), step([])] },
};
for (const [what, answer] of Object.entries(BAD)) {
  test(`refuses ${what}`, () => fails(fake(reply(answer)).gemini, 'ai-bad-answer'));
}

test('an answer cut short is refused', () => fails(fake(reply(ANSWER, 'MAX_TOKENS')).gemini, 'ai-bad-answer'));
test('things that are not food are not cooked', () => fails(fake(reply({ ...ANSWER, notFood: ['tomato'] })).gemini, 'ai-not-food'));

async function post(gemini, foods) {
  const server = createApp({ geminiApiKey: KEY, gemini, mealdb: { meals: async () => [] } }).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  try {
    const res = await fetch(`http://127.0.0.1:${server.address().port}/api/recipes/ai`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ foods }),
    });
    return { status: res.status, text: await res.text() };
  } finally {
    server.close();
  }
}

test('the route answers with the recipe, and leaves out food past its date', async () => {
  const { calls, gemini } = fake(reply(ANSWER));
  const { status, text } = await post(gemini, [...POT, { ...onion, kind: 'eggs', daysLeft: -1 }]);
  assert.equal(status, 200);
  assert.equal(JSON.parse(text).recipe.name, 'Tomato rice');
  assert.equal(JSON.parse(calls[0].body.contents[0].parts[0].text).foods.length, 3);
});

test('the route refuses foods without a quantity', async () => {
  for (const foods of [undefined, [], [{ ...tomato, amount: 0 }], [{ ...tomato, unit: 'a b' }], [{ ...tomato, daysLeft: -1 }]]) {
    assert.equal((await post(null, foods)).status, 400);
  }
});

test('a failure gives a clear code, and the key is neither sent nor logged', async () => {
  const log = console.error;
  for (const [response, status, code] of [[refusal(429), 429, 'ai-quota'], [refusal(403), 502, 'ai-key'], [reply('oops'), 502, 'ai-bad-answer']]) {
    const answer = await post(fake(response).gemini, POT);
    assert.deepEqual([answer.status, answer.text], [status, `{"error":"${code}"}`]);
  }
  // Two lines for the failures with a second try, one for the refused key.
  assert.equal(log.mock.callCount(), 5);
  assert.ok(!JSON.stringify(log.mock.calls.map((c) => c.arguments)).includes(KEY));
});
