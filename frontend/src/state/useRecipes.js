import { useEffect, useState } from 'react';
import { aiSearch, bookSearch, withoutShopping } from '../lib/recipes.js';

// Food often goes in the pot in quick succession: wait for a short pause before searching.
const SETTLE = 250;

// status: empty, loading, ready or error.
function useSearch(search, foods, noShopping) {
  const key = search.keyOf(foods, noShopping);
  const [answer, setAnswer] = useState({});
  const [attempt, setAttempt] = useState(0);
  const isEmpty = foods.length === 0;

  useEffect(() => {
    if (isEmpty || search.known(key)) return undefined;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      let error;
      try {
        await search.find(key, controller.signal);
      } catch (failure) {
        error = failure.code ?? 'unavailable';
      }
      if (!controller.signal.aborted) setAnswer({ key, error });
    }, SETTLE);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, key, isEmpty, attempt]);

  function retry() {
    setAnswer({});
    setAttempt((n) => n + 1);
  }

  const result = isEmpty ? undefined : search.known(key);
  const error = !result && answer.key === key ? answer.error : undefined;
  let status = 'loading';
  if (isEmpty) status = 'empty';
  else if (result) status = 'ready';
  else if (error) status = 'error';
  return { status, result, error, retry };
}

// Recipes of TheMealDB for the foods in the pot, best first. `hidden` counts those that need shopping.
export function useRecipes(foods, noShopping) {
  const { result, ...search } = useSearch(bookSearch, foods, noShopping);
  const recipes = result?.recipes ?? [];
  return { ...search, recipes: noShopping ? withoutShopping(recipes) : recipes, hidden: result?.hidden ?? 0 };
}

// The recipe Gemini writes for the foods in the pot. It takes around twenty seconds.
export function useAiRecipe(foods) {
  const { result, ...search } = useSearch(aiSearch, foods);
  return { ...search, recipe: result };
}
