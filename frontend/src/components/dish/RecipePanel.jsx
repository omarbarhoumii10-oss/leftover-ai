import Dish from '../../art/Dish.jsx';
import { duration, plateSteps } from '../../lib/dish.js';
import Button from '../Button.jsx';

const withMeasure = ({ name, measure }) => (measure ? `${name} (${measure})` : name);

function Ingredients({ title, items }) {
  if (items.length === 0) return null;
  return (
    <div>
      <dt>{title}</dt>
      <dd>{items.map(withMeasure).join(', ')}</dd>
    </div>
  );
}

// What the recipe needs, then its steps. Times that TheMealDB does not give are marked "about".
export default function RecipePanel({ recipe }) {
  const { ingredients, steps, uses } = recipe;
  const plates = plateSteps(steps, uses);
  return (
    <section className="recipe" aria-label="Recipe">
      <h2>
        Ready in {recipe.estimated && 'about '}
        {duration(recipe.minutes)}
      </h2>
      <dl className="recipe-ingredients">
        <Ingredients title="From your pot" items={ingredients.filter((i) => i.kind)} />
        <Ingredients title="You also need" items={ingredients.filter((i) => !i.kind && !i.basic)} />
        <Ingredients title="Kitchen basics" items={ingredients.filter((i) => i.basic)} />
      </dl>
      <ol className="recipe-steps">
        {steps.map((step, i) => (
          <li key={i}>
            <Dish ingredients={plates[i]} size={82} />
            <p>
              {i + 1}. {step.text}
            </p>
            <span>
              {step.estimated && 'about '}
              {duration(step.minutes, true)}
            </span>
          </li>
        ))}
      </ol>
      <div className="recipe-end">
        <Button to="/fridge">Back to the fridge</Button>
        <a href={recipe.url} target="_blank" rel="noreferrer">
          Recipe from {recipe.source}
        </a>
      </div>
    </section>
  );
}
