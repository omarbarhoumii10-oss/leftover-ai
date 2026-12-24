import Dish from '../../art/Dish.jsx';
import { guessDish } from '../../lib/pot.js';

// Preview of the dish. The name is a stand-in until feat/mealdb-recipes.
export default function SmellsLike({ pot, total }) {
  const guess = guessDish(pot);
  return (
    <section className="smells-like" aria-label="Recipe preview">
      <div className="smells-like-dish">
        <Dish ingredients={pot.map((f) => f.kind)} size={92} />
        <div>
          <p>Smells like</p>
          <h2>{guess ?? 'Nothing yet'}</h2>
        </div>
      </div>
      <div className="smells-like-progress" role="img" aria-label={`${pot.length} of ${total} ingredients in the pot`}>
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={i < pot.length ? 'done' : undefined} />
        ))}
      </div>
      <p>{guess ? 'Just a guess for now. Real recipes are coming soon.' : 'Put something in the pot to get an idea.'}</p>
    </section>
  );
}
