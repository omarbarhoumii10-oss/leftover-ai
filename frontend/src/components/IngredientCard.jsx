import { CheckIcon, ClockIcon, CloseIcon } from '../art/icons.jsx';
import Ingredient from '../art/Ingredient.jsx';
import { foodName, quantityLabel } from '../../../shared/catalog.js';
import { freshness, isExpired, isUrgent } from '../lib/freshness.js';
import Button from './Button.jsx';
import './IngredientCard.css';

export default function IngredientCard({ food, selected = false, onToggle, onRemove }) {
  const { label, level } = freshness(food.daysLeft);
  const name = foodName(food);
  const content = (
    <>
      <span className="ingredient-card-art">
        <Ingredient id={food.kind} />
      </span>
      <span className="ingredient-card-name">{name}</span>
      <span className="ingredient-card-quantity">{quantityLabel(food)}</span>
      <span className={`freshness freshness-${level}`}>
        {isUrgent(food.daysLeft) && <ClockIcon />}
        {label}
      </span>
    </>
  );

  if (isExpired(food.daysLeft)) {
    return (
      <div className="ingredient-card ingredient-card-expired">
        {content}
        <Button variant="quiet" onClick={onRemove} aria-label={`Take out ${name}, past its date`}>
          Take out
        </Button>
      </div>
    );
  }

  return (
    <div className="ingredient-card-slot">
      <button
        type="button"
        className={`ingredient-card ingredient-card-${level}`}
        aria-pressed={selected}
        onClick={onToggle}
      >
        {selected && (
          <span className="ingredient-card-check">
            <CheckIcon />
          </span>
        )}
        {content}
      </button>
      <button type="button" className="ingredient-card-remove" onClick={onRemove} aria-label={`Remove ${name} from the fridge`}>
        <CloseIcon />
      </button>
    </div>
  );
}
