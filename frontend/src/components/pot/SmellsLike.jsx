import Dish from '../../art/Dish.jsx';
import { foodName } from '../../../../shared/catalog.js';
import { isUrgent } from '../../lib/freshness.js';
import { listNames } from '../../lib/dish.js';
import { dishLook } from '../../lib/dish.js';
import { aiReason } from '../../lib/recipes.js';
import Button from '../Button.jsx';
import NoShoppingSwitch from '../NoShoppingSwitch.jsx';

function describe({ status, error, best, pot, hidden }) {
  if (status === 'empty') return ['Nothing yet', 'Put something in the pot to get an idea.'];
  if (status === 'loading') return ['Let me sniff…', 'Looking through the recipe book.'];
  if (status === 'error') return ['No idea', error === 'outdated' ? aiReason(error) : 'The recipe book did not open.'];
  if (!best && hidden > 0) {
    return ['Your own idea', 'Nothing in our book is sure to need no shopping. Cook it: our AI cook only uses what you have.'];
  }
  if (!best) return ['Something new', 'No recipe in our book uses this. Try adding another ingredient.'];
  const urgent = pot.filter((f) => isUrgent(f.daysLeft) && best.uses.includes(f.kind));
  if (urgent.length === 0) return [best.name, 'From our recipe book.'];
  return [best.name, `Uses your ${listNames(urgent.map(foodName))} in time.`];
}

// Preview of the best recipe for what is in the pot.
export default function SmellsLike({ pot, total, status, error, recipes, hidden, onRetry }) {
  const [best] = recipes;
  const [name, note] = describe({ status, error, best, pot, hidden });
  return (
    <section className="smells-like" aria-label="Recipe preview" aria-live="polite">
      <div className="smells-like-dish">
        <Dish ingredients={best ? best.uses : pot.map((f) => f.kind)} {...(best && dishLook(best))} size={92} />
        <div>
          <p>Smells like</p>
          <h2>{name}</h2>
        </div>
      </div>
      <div className="smells-like-progress" role="img" aria-label={`${pot.length} of ${total} ingredients in the pot`}>
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={i < pot.length ? 'done' : undefined} />
        ))}
      </div>
      <p>{note}</p>
      <NoShoppingSwitch />
      {status === 'error' && (
        <Button variant="quiet" onClick={onRetry}>
          Try again
        </Button>
      )}
    </section>
  );
}
