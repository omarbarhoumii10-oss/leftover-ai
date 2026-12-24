import Dish from '../../art/Dish.jsx';
import { Confetti } from '../../art/effects.jsx';
import WasteBadge from '../WasteBadge.jsx';

// The plate with its confetti and the food saved, when it is known.
export default function DishScene({ name, uses, grams }) {
  return (
    <div className="dish-scene">
      <Confetti />
      <Dish ingredients={uses} title={`A plate of ${name}`} />
      {grams > 0 && (
        <div className="dish-badge">
          <WasteBadge grams={grams} />
        </div>
      )}
    </div>
  );
}
