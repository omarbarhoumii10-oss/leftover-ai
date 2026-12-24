import { useEffect, useState } from 'react';
import { findRecipes, knownRecipes, searchKey } from '../lib/recipes.js';

// Food often goes in the pot in quick succession: wait for a short pause before searching.
const SETTLE = 250;

// Recipes for the foods in the pot. status: empty, loading, ready or error.
export function useRecipes(foods) {
  const key = searchKey(foods);
  const [answer, setAnswer] = useState({});
  const [attempt, setAttempt] = useState(0);
  const isEmpty = foods.length === 0;

  useEffect(() => {
    if (isEmpty || knownRecipes(key)) return undefined;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        await findRecipes(key, controller.signal);
        if (!controller.signal.aborted) setAnswer({ key });
      } catch {
        if (!controller.signal.aborted) setAnswer({ key, failed: true });
      }
    }, SETTLE);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [key, isEmpty, attempt]);

  function retry() {
    setAnswer({});
    setAttempt((n) => n + 1);
  }

  const recipes = knownRecipes(key);
  let status = 'loading';
  if (isEmpty) status = 'empty';
  else if (recipes) status = 'ready';
  else if (answer.key === key && answer.failed) status = 'error';
  return { status, recipes: recipes ?? [], retry };
}
