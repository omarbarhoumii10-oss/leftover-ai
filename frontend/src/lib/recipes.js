// Answers already received, so going from the pot to the dish does not ask again.
const known = new Map();

export class SearchError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

const sorted = (foods) =>
  foods
    .map(({ kind, name, amount, unit, daysLeft }) => ({ kind, name, amount, unit, daysLeft }))
    .sort((a, b) => a.daysLeft - b.daysLeft || a.kind.localeCompare(b.kind) || a.amount - b.amount);

async function ask(path, key, signal) {
  const response = await fetch(path, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: key,
    signal,
  });
  const answer = await response.json().catch(() => ({}));
  if (!response.ok) throw new SearchError(answer.error ?? 'unavailable');
  return answer;
}

// Never shows a recipe that needs shopping as one that does not, whatever the backend answers.
export const withoutShopping = (recipes) => recipes.filter((recipe) => recipe.noShopping === true);

// A backend started before an update answers without the newer fields. Better to say so than to guess.
function checkVersion(isCurrent) {
  if (!isCurrent) throw new SearchError('outdated');
}

// The key of a search is the body of its request: same pot, same answer.
const createSearch = (path, keyOf, read) => ({
  keyOf,
  known: (key) => known.get(path + key),
  async find(key, signal) {
    const result = read(await ask(path, key, signal));
    known.set(path + key, result);
    return result;
  },
});

// Recipes of TheMealDB that fit the pot, best first, and the number hidden because they need shopping.
export const bookSearch = createSearch(
  '/api/recipes/search',
  (foods, noShopping) => JSON.stringify({ foods: sorted(foods), noShopping }),
  ({ recipes, hidden }) => {
    checkVersion(Number.isInteger(hidden) && recipes.every((r) => typeof r.noShopping === 'boolean'));
    return { recipes, hidden };
  },
);

// One recipe written by Gemini for this very pot. It never needs shopping, so the mode changes nothing.
export const aiSearch = createSearch(
  '/api/recipes/ai',
  (foods) => JSON.stringify({ foods: sorted(foods) }),
  ({ recipe }) => {
    checkVersion(recipe.noShopping === true);
    return recipe;
  },
);

const REASONS = {
  outdated: 'The backend is older than this page. Restart it, then try again.',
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
