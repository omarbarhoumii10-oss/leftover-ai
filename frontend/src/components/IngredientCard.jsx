import { CheckIcon } from '../art/icons.jsx';
import Ingredient from '../art/Ingredient.jsx';
import { freshness } from '../lib/freshness.js';
import './IngredientCard.css';

export default function IngredientCard({ id, name, quantity, daysLeft, selected = false, onToggle }) {
  const { label, level } = freshness(daysLeft);
  return (
    <button type="button" className="ingredient-card" aria-pressed={selected} onClick={onToggle}>
      {selected && (
        <span className="ingredient-card-check">
          <CheckIcon />
        </span>
      )}
      <Ingredient id={id} />
      <span className="ingredient-card-name">{name}</span>
      <span className="ingredient-card-quantity">{quantity}</span>
      <span className={`freshness freshness-${level}`}>{label}</span>
    </button>
  );
}
