import Dish from '../../art/Dish.jsx';
import { dishLook, duration, plateSteps } from '../../lib/dish.js';
import Button from '../Button.jsx';

// What the pot is short of. A kind can be asked for twice, such as onions for the sauce and the top.
const shortOf = (ingredients) =>
  ingredients
    .filter((i) => i.enough === false)
    .map(({ name, measure }) => ({ name: `more ${name}`, measure: `${measure} in all` }));

const withMeasure = ({ name, measure }) => (measure ? `${name} (${measure})` : name);

function Ingredients({ title, items, none }) {
  if (items.length === 0 && !none) return null;
  return (
    <div>
      <dt>{title}</dt>
      <dd>{items.map(withMeasure).join(', ') || none}</dd>
    </div>
  );
}

// AI recipes also have a title and a sign that the step is done.
function StepText({ number, step }) {
  return (
    <div className="recipe-step-text">
      {step.title && (
        <h3>
          {number}. {step.title}
        </h3>
      )}
      <p>
        {!step.title && `${number}. `}
        {step.text}
      </p>
      {step.doneWhen && (
        <p className="recipe-done-when">
          <strong>It’s ready when:</strong> {step.doneWhen}
        </p>
      )}
    </div>
  );
}

// What the recipe needs, then its steps. Estimated times are marked "about".
export default function RecipePanel({ recipe, onCook }) {
  const { ingredients, steps, uses } = recipe;
  const plates = plateSteps(steps, uses);
  const look = dishLook(recipe);
  return (
    <section className="recipe" aria-label="Recipe">
      <h2>
        Ready in {recipe.estimated && 'about '}
        {duration(recipe.minutes)}
      </h2>
      <dl className="recipe-ingredients">
        <Ingredients title="From your pot" items={ingredients.filter((i) => i.kind)} />
        <Ingredients
          title="You also need"
          items={[...ingredients.filter((i) => !i.kind && !i.basic), ...shortOf(ingredients)]}
          none={recipe.noShopping && 'Nothing to buy!'}
        />
        <Ingredients title="Check you have" items={ingredients.filter((i) => i.enough === null)} />
        <Ingredients title="Kitchen basics" items={ingredients.filter((i) => i.basic)} />
      </dl>
      <ol className="recipe-steps">
        {steps.map((step, i) => (
          <li key={i}>
            <Dish ingredients={plates[i]} {...look} size={82} />
            <StepText number={i + 1} step={step} />
            <span>
              {step.estimated && 'about '}
              {duration(step.minutes, true)}
            </span>
          </li>
        ))}
      </ol>
      <div className="recipe-end">
        <Button onClick={onCook}>I cooked it!</Button>
        <Button to="/fridge" variant="quiet">
          Back to the fridge
        </Button>
        {recipe.url ? (
          <a href={recipe.url} target="_blank" rel="noreferrer">
            Recipe from {recipe.source}
          </a>
        ) : (
          <p>Written by {recipe.source}, an AI. Times are estimates: trust your eyes, and check that meat is cooked through.</p>
        )}
      </div>
    </section>
  );
}
