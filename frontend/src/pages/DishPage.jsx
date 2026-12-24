import { useSearchParams } from 'react-router';
import Dish from '../art/Dish.jsx';
import Ingredient from '../art/Ingredient.jsx';
import Pot from '../art/Pot.jsx';
import Button from '../components/Button.jsx';
import DishScene from '../components/dish/DishScene.jsx';
import RecipePanel from '../components/dish/RecipePanel.jsx';
import GameScreen from '../components/GameScreen.jsx';
import Placeholder from '../components/Placeholder.jsx';
import { foodName } from '../lib/catalog.js';
import { listNames } from '../lib/dish.js';
import { isUrgent } from '../lib/freshness.js';
import { usePage } from '../lib/usePage.js';
import { wasteSaved } from '../lib/waste.js';
import { useKitchen } from '../state/KitchenProvider.jsx';
import { useRecipes } from '../state/useRecipes.js';
import './DishPage.css';

export default function DishPage() {
  const { pot } = useKitchen();
  const { status, recipes, retry } = useRecipes(pot);
  // ?recipe= keeps the choice in the address, so Back and reload work.
  const [params] = useSearchParams();
  const recipe = recipes.find((r) => r.id === params.get('recipe')) ?? recipes[0];
  usePage(recipe?.name ?? 'Dish');

  return (
    <GameScreen screen="dish" step={recipe ? 'Enjoy!' : 'Cook'}>
      {recipe ? <Reveal recipe={recipe} recipes={recipes} pot={pot} /> : <NoDish status={status} pot={pot} onRetry={retry} />}
    </GameScreen>
  );
}

function Reveal({ recipe, recipes, pot }) {
  const saved = pot.filter((f) => recipe.uses.includes(f.kind));
  const left = pot.filter((f) => !recipe.uses.includes(f.kind));
  const cannotWait = left.filter((f) => isUrgent(f.daysLeft));
  const others = recipes.filter((r) => r !== recipe);
  return (
    <div className="dish">
      <div className="dish-show">
        <h1 className={recipe.name.length > 28 ? 'dish-long-name' : undefined}>{recipe.name}</h1>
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
        {others.length > 0 && (
          <nav className="dish-others" aria-label="Other recipes for your pot">
            <h2>Not in the mood? Try another</h2>
            <ul>
              {others.map((other) => (
                <li key={other.id}>
                  <Button to={`/dish?recipe=${other.id}`} variant="quiet">
                    {other.name}
                  </Button>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
      <RecipePanel recipe={recipe} />
    </div>
  );
}

function NoDish({ status, pot, onRetry }) {
  if (status === 'empty') {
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
  if (status === 'loading') {
    return (
      <div role="status">
        <Placeholder art={<Pot steaming ingredients={kinds} width={420} />} title="Stirring the pot…">
          Looking for the recipe that saves the most.
        </Placeholder>
      </div>
    );
  }
  if (status === 'error') {
    return (
      <Placeholder
        art={<Pot ingredients={kinds} width={420} />}
        title="The recipe book is stuck"
        action={
          <Button variant="secondary" onClick={onRetry}>
            Try again
          </Button>
        }
      >
        We could not reach it. Check your connection. Your ingredients are still in the pot.
      </Placeholder>
    );
  }
  return (
    <Placeholder
      art={<Pot ingredients={kinds} width={420} />}
      title="No recipe for this one"
      action={
        <Button to="/fridge" variant="secondary">
          Add something else
        </Button>
      }
    >
      Nothing in our book uses {listNames(pot.map(foodName))}. An egg, an onion or a tomato opens many recipes.
    </Placeholder>
  );
}
