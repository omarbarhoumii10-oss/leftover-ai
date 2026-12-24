import { unitGrams } from '../../../shared/catalog.js';
import { compareFood } from '../../../shared/measures.js';

// What a recipe takes from each food of the pot, in grams: never more than there is, the player's own food before
// the samples, then the closest date first. `unsure` lists the foods whose measure cannot be compared ("1 cup").
export function takeFood(recipe, foods) {
  const taken = [];
  const unsure = [];
  for (const kind of recipe.uses) {
    const mine = foods.filter((f) => f.kind === kind);
    if (mine.length === 0) continue;
    let { need } = compareFood(kind, recipe.ingredients, foods);
    if (need === null) {
      unsure.push(...mine);
      continue;
    }
    mine.sort((a, b) => Number(!!a.sample) - Number(!!b.sample) || a.daysLeft - b.daysLeft);
    for (const food of mine) {
      const grams = Math.min(need, food.amount * unitGrams(food));
      need -= grams;
      if (grams > 0) taken.push({ food, grams });
    }
  }
  return { taken, unsure };
}

// Food saved by a recipe. What cannot be compared is not counted.
export const wasteSaved = (recipe, foods) =>
  Math.floor(takeFood(recipe, foods).taken.reduce((sum, t) => sum + t.grams, 0) + 1e-6);
