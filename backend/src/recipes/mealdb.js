const URL_BASE = 'https://www.themealdb.com/api/json/v1/1';
const LETTERS = [...'abcdefghijklmnopqrstuvwxyz'];
const DAY = 24 * 60 * 60 * 1000;
const TIMEOUT = 10_000;
const MAX_AT_ONCE = 4;

export class MealdbError extends Error {}

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Client of the free TheMealDB API. The free tier filters by one ingredient at a time and refuses
// bursts of requests (429). So the recipes are read once a day, 26 requests in all, and matched here.
export function createMealdb({ fetch = globalThis.fetch, now = Date.now, retryDelay = 3000 } = {}) {
  let meals = null;
  let readAt = 0;
  let reading = null;

  async function mealsStartingWith(letter, canRetry = true) {
    const response = await fetch(`${URL_BASE}/search.php?f=${letter}`, { signal: AbortSignal.timeout(TIMEOUT) });
    if (response.status === 429 && canRetry) {
      await pause(retryDelay);
      return mealsStartingWith(letter, false);
    }
    if (!response.ok) throw new Error(`status ${response.status}`);
    // `meals` is null when no recipe starts with the letter.
    return (await response.json()).meals ?? [];
  }

  async function readAll() {
    const waiting = [...LETTERS];
    const all = [];
    const work = async () => {
      while (waiting.length > 0) all.push(...(await mealsStartingWith(waiting.shift())));
    };
    try {
      await Promise.all(Array.from({ length: MAX_AT_ONCE }, work));
    } catch (cause) {
      waiting.length = 0;
      throw new MealdbError('TheMealDB did not answer', { cause });
    }
    meals = all;
    readAt = now();
  }

  return {
    // All the recipes. Searches made at the same time share one reading.
    async meals() {
      if (meals && now() - readAt < DAY) return meals;
      reading ??= readAll().finally(() => {
        reading = null;
      });
      try {
        await reading;
      } catch (error) {
        // Yesterday's recipes are better than none.
        if (!meals) throw error;
        console.error(error.message, error.cause?.message ?? '');
      }
      return meals;
    },
  };
}
