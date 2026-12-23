import { useId } from 'react';
import IngredientCard from '../IngredientCard.jsx';
import './FoodShelf.css';

export default function FoodShelf({ title, icon, foods, picked, onToggle, onRemove }) {
  const heading = useId();
  if (!foods.length) return null;
  return (
    <section aria-labelledby={heading}>
      <h2 id={heading} className="food-shelf-title">
        {icon}
        {title}
      </h2>
      <ul className="food-shelf">
        {foods.map((food) => (
          <li key={food.id}>
            <IngredientCard
              food={food}
              selected={picked.includes(food.id)}
              onToggle={() => onToggle(food.id)}
              onRemove={() => onRemove(food.id)}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
