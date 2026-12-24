import Dish from '../../art/Dish.jsx';
import Pot from '../../art/Pot.jsx';
import { foodName } from '../../../../shared/catalog.js';
import { listNames } from '../../lib/dish.js';
import { aiReason } from '../../lib/recipes.js';
import { useKitchen } from '../../state/KitchenProvider.jsx';
import Button from '../Button.jsx';
import Placeholder from '../Placeholder.jsx';

// The AI failed, and the recipes of the book are all hidden by the zero shopping mode.
function NothingWithoutShopping({ kinds, ai }) {
  const { setNoShopping } = useKitchen();
  return (
    <Placeholder
      art={<Pot ingredients={kinds} width={420} />}
      title="Nothing without shopping"
      action={
        <div className="no-dish-actions">
          <Button to="/fridge" variant="secondary">
            Add an ingredient
          </Button>
          <Button variant="quiet" onClick={() => setNoShopping(false)}>
            Switch the mode off
          </Button>
          {ai.error !== 'ai-off' && (
            <Button variant="quiet" onClick={ai.retry}>
              Ask the AI again
            </Button>
          )}
        </div>
      }
    >
      {aiReason(ai.error)} And no recipe in our book is certain to work without shopping.
    </Placeholder>
  );
}

// The Dish screen while there is no recipe to show.
export default function NoDish({ pot, ai, book, bestId }) {
  if (pot.length === 0) {
    return (
      <Placeholder
        art={<Dish size={340} />}
        title="Your plate is empty"
        action={
          <Button to="/fridge" variant="secondary">
            Open my fridge
          </Button>
        }
      >
        Put something in the pot first, then cook it.
      </Placeholder>
    );
  }

  const kinds = pot.map((f) => f.kind);
  if (ai.status === 'loading') {
    return (
      <Placeholder
        art={<Pot steaming ingredients={kinds} mood="delighted" width={420} />}
        title="Writing a recipe just for your pot…"
        action={
          bestId && (
            <Button to={`/dish?recipe=${bestId}`} variant="secondary">
              Show me one from the book
            </Button>
          )
        }
      >
        <span role="status">Usually 20 seconds, 45 at most. Every cut, every minute, only with what you have.</span>
      </Placeholder>
    );
  }
  if (book.status === 'loading') {
    return (
      <Placeholder art={<Pot steaming ingredients={kinds} width={420} />} title="Opening the recipe book…">
        <span role="status">{aiReason(ai.error)} Looking for a recipe in our book instead.</span>
      </Placeholder>
    );
  }

  if (book.status === 'ready' && book.hidden > 0) return <NothingWithoutShopping kinds={kinds} ai={ai} />;

  const outdated = [ai.error, book.error].includes('outdated');
  let rest = `And nothing in our book uses ${listNames(pot.map(foodName))}.`;
  if (outdated) rest = 'Your ingredients are still in the pot.';
  else if (book.status === 'error') {
    rest = 'The recipe book did not open either. Check your connection. Your ingredients are still in the pot.';
  }

  function retry() {
    ai.retry();
    if (book.status === 'error') book.retry();
  }

  return (
    <Placeholder
      art={<Pot ingredients={kinds} width={420} />}
      title={book.status === 'error' ? 'The kitchen is closed' : 'No recipe for this one'}
      action={
        <div className="no-dish-actions">
          <Button variant="secondary" onClick={retry}>
            Try again
          </Button>
          <Button to="/fridge" variant="quiet">
            Add something else
          </Button>
        </div>
      }
    >
      {aiReason(outdated ? 'outdated' : ai.error)}{' '}
      {rest}
    </Placeholder>
  );
}
