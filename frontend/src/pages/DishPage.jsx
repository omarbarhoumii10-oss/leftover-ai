import { useSearchParams } from 'react-router';
import Ingredient from '../art/Ingredient.jsx';
import Button from '../components/Button.jsx';
import DishScene from '../components/dish/DishScene.jsx';
import NoDish from '../components/dish/NoDish.jsx';
import RecipePanel from '../components/dish/RecipePanel.jsx';
import GameScreen from '../components/GameScreen.jsx';
import NoShoppingSwitch from '../components/NoShoppingSwitch.jsx';
import { foodName } from '../../../shared/catalog.js';
import { listNames } from '../lib/dish.js';
import { isUrgent } from '../lib/freshness.js';
import { aiReason } from '../lib/recipes.js';
import { usePage } from '../lib/usePage.js';
import { wasteSaved } from '../lib/waste.js';
import { useKitchen } from '../state/KitchenProvider.jsx';
import { useAiRecipe, useRecipes } from '../state/useRecipes.js';
import './DishPage.css';

export default function DishPage() {
  const { pot, noShopping } = useKitchen();
  const ai = useAiRecipe(pot);
  const book = useRecipes(pot, noShopping);
  const [best] = book.recipes;
  const all = ai.recipe ? [ai.recipe, ...book.recipes] : book.recipes;

  // The recipe written for the pot comes first, the book steps in when there is none.
  // ?recipe= keeps the choice of the player in the address, so Back and reload work.
  const [params] = useSearchParams();
  const chosen = all.find((r) => r.id === params.get('recipe'));
  const recipe = chosen ?? ai.recipe ?? (ai.status === 'error' ? best : undefined);
  usePage(recipe?.name ?? 'Dish');

  return (
    <GameScreen screen="dish" step={recipe ? 'Enjoy!' : 'Cook'}>
      {recipe ? (
        <Reveal recipe={recipe} others={all.filter((r) => r !== recipe)} pot={pot} ai={ai} hidden={book.hidden} />
      ) : (
        <NoDish pot={pot} ai={ai} book={book} bestId={best?.id} />
      )}
    </GameScreen>
  );
}

// Tells what happens to the AI recipe while one from the book is shown.
function AiNews({ ai }) {
  if (ai.status === 'loading') {
    return (
      <p className="dish-news" role="status">
        Your own recipe is still being written. It will show up below.
      </p>
    );
  }
  if (ai.status !== 'error') return null;
  return (
    <div className="dish-news" role="status">
      <p>{aiReason(ai.error)} Here is one from our book.</p>
      {ai.error !== 'ai-off' && (
        <Button variant="quiet" onClick={ai.retry}>
          Ask again
        </Button>
      )}
    </div>
  );
}

function Reveal({ recipe, others, pot, ai, hidden }) {
  const saved = pot.filter((f) => recipe.uses.includes(f.kind));
  const left = pot.filter((f) => !recipe.uses.includes(f.kind));
  const cannotWait = left.filter((f) => isUrgent(f.daysLeft));
  return (
    <div className="dish">
      <div className="dish-show">
        <h1 className={recipe.name.length > 28 ? 'dish-long-name' : undefined}>{recipe.name}</h1>
        {recipe !== ai.recipe && <AiNews ai={ai} />}
        <DishScene name={recipe.name} uses={recipe.uses} grams={wasteSaved(recipe, pot)} />
        <div className="dish-saved">
          <p>You’re saving these ingredients from the bin!</p>
          <ul>
            {saved.map((food) => (
              <li key={food.id}>
                <Ingredient id={food.kind} size={58} title={foodName(food)} />
              </li>
            ))}
          </ul>
        </div>
        {left.length > 0 && (
          <p className="dish-left">
            Not in this recipe: {listNames(left.map(foodName))}.
            {cannotWait.length > 0 && ` Still to eat by tomorrow: ${listNames(cannotWait.map(foodName))}.`}
          </p>
        )}
        <nav className="dish-others" aria-label="Other recipes for your pot">
          <h2>Not in the mood? Try another</h2>
          <NoShoppingSwitch />
          {others.length > 0 && (
            <ul>
              {others.map((other) => (
                <li key={other.id}>
                  <Button to={`/dish?recipe=${other.id}`} variant={other === ai.recipe ? 'secondary' : 'quiet'}>
                    {other === ai.recipe ? `Written for you: ${other.name}` : other.name}
                  </Button>
                </li>
              ))}
            </ul>
          )}
          {hidden > 0 && (
            <p>
              {hidden} {hidden === 1 ? 'recipe is' : 'recipes are'} hidden: not certain without shopping.
            </p>
          )}
        </nav>
      </div>
      <RecipePanel recipe={recipe} />
    </div>
  );
}
