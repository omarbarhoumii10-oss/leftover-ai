// Answers already received, so going from the pot to the dish does not ask again.
const known = new Map();

export function searchKey(foods) {
  const wanted = foods.map(({ kind, name, daysLeft }) => ({ kind, name, daysLeft }));
  return JSON.stringify(wanted.sort((a, b) => a.daysLeft - b.daysLeft || a.kind.localeCompare(b.kind)));
}

export const knownRecipes = (key) => known.get(key);

// Asks the backend for the recipes that fit the pot, best first.
export async function findRecipes(key, signal) {
  const response = await fetch('/api/recipes/search', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: `{"foods":${key}}`,
    signal,
  });
  if (!response.ok) throw new Error(`Recipe search failed: ${response.status}`);
  const { recipes } = await response.json();
  known.set(key, recipes);
  return recipes;
}
