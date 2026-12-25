import Dish from '../../art/Dish.jsx';
import { Confetti } from '../../art/effects.jsx';
import { dishLook } from '../../lib/dish.js';
import WasteBadge from '../WasteBadge.jsx';

// The plate with its confetti and the food saved, when it is known.
export default function DishScene({ recipe, grams }) {
  return (
    <div className="dish-scene">
      <Confetti />
      <Dish ingredients={recipe.uses} {...dishLook(recipe)} title={`A plate of ${recipe.name}`} />
      {grams > 0 && (
        <div className="dish-badge">
          <WasteBadge grams={grams} />
        </div>
      )}
    </div>
  );
}
