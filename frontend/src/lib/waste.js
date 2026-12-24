import { compareFood } from '../../../shared/measures.js';

// Food saved by a recipe: what it uses of each food in the pot, never more than there is.
export function wasteSaved(recipe, foods) {
  const saved = recipe.uses.map((kind) => {
    const { have, need } = compareFood(kind, recipe.ingredients, foods);
    return need === null ? have : Math.min(have, need);
  });
  return Math.round(saved.reduce((sum, n) => sum + n, 0));
}
