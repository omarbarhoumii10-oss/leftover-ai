// Answers already received, so going from the pot to the dish does not ask again.
const known = new Map();

export class SearchError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

const toKey = (foods) =>
  JSON.stringify(foods.sort((a, b) => a.daysLeft - b.daysLeft || a.kind.localeCompare(b.kind)));

async function ask(path, key, signal) {
  const response = await fetch(path, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: `{"foods":${key}}`,
    signal,
  });
  const answer = await response.json().catch(() => ({}));
  if (!response.ok) throw new SearchError(answer.error ?? 'unavailable');
  return answer;
}

// A search turns the foods of the pot into a key, and asks the backend about it.
const createSearch = (path, toFood, read) => ({
  keyOf: (foods) => toKey(foods.map(toFood)),
  known: (key) => known.get(path + key),
  async find(key, signal) {
    const result = read(await ask(path, key, signal));
    known.set(path + key, result);
    return result;
  },
});

// Recipes of TheMealDB that fit the pot, best first.
export const bookSearch = createSearch(
  '/api/recipes/search',
  ({ kind, name, daysLeft }) => ({ kind, name, daysLeft }),
  ({ recipes }) => recipes,
);

// One recipe written by Gemini for this very pot.
export const aiSearch = createSearch(
  '/api/recipes/ai',
  ({ kind, name, amount, unit, daysLeft }) => ({ kind, name, amount, unit, daysLeft }),
  ({ recipe }) => recipe,
);

const REASONS = {
  'ai-off': 'AI recipes are switched off.',
  'ai-key': 'Our AI cook lost the key to the kitchen.',
  'ai-quota': 'Our AI cook has written enough recipes for now.',
  'ai-busy': 'Our AI cook is swamped right now.',
  'ai-timeout': 'Our AI cook took too long.',
  'ai-not-food': 'Our AI cook found something in the pot that is not food.',
  'ai-bad-answer': 'Our AI cook wrote something we could not trust.',
};

// Why there is no AI recipe, in words for the player.
export const aiReason = (code) => REASONS[code] ?? 'Our AI cook did not answer.';
