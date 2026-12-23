import { useState } from 'react';
import Basket from './art/Basket.jsx';
import Dish from './art/Dish.jsx';
import Fridge from './art/Fridge.jsx';
import { BinIcon, RecipeBookIcon } from './art/icons.jsx';
import Pot from './art/Pot.jsx';
import Button from './components/Button.jsx';
import IngredientCard from './components/IngredientCard.jsx';
import Logo from './components/Logo.jsx';
import WasteBadge from './components/WasteBadge.jsx';
import './App.css';

const FOOD = [
  { id: 'tomato', name: 'Tomatoes', quantity: '2 left', daysLeft: 0 },
  { id: 'eggs', name: 'Eggs', quantity: '2 left', daysLeft: 3 },
  { id: 'cheese', name: 'Cheese', quantity: 'Half a block', daysLeft: 7 },
  { id: 'rice', name: 'Cooked rice', quantity: '1 bowl', daysLeft: 0 },
  { id: 'onion', name: 'Onion', quantity: '1 left', daysLeft: 5 },
  { id: 'chicken', name: 'Chicken', quantity: '1 drumstick', daysLeft: 1 },
  { id: 'pasta', name: 'Pasta', quantity: 'Half a bag', daysLeft: 90 },
  { id: 'spinach', name: 'Spinach', quantity: '1 handful', daysLeft: 0 },
  { id: 'carrot', name: 'Carrots', quantity: '3 left', daysLeft: 7 },
  { id: 'mushroom', name: 'Mushrooms', quantity: '4 left', daysLeft: 1 },
  { id: 'lemon', name: 'Half a lemon', quantity: 'No drawing yet', daysLeft: -1 },
];

// Temporary gallery to review the illustrations. Replaced by the Home screen in feat/home.
export default function App() {
  const [picked, setPicked] = useState(['rice', 'eggs', 'onion', 'spinach', 'tomato']);
  const toggle = (id) => setPicked((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  return (
    <main className="gallery">
      <Logo />
      <h1>Illustrations</h1>
      <p>Tap an ingredient: the basket, the pot and the dish follow.</p>

      <section className="gallery-cards" aria-label="Ingredients">
        {FOOD.map((food) => (
          <IngredientCard key={food.id} {...food} selected={picked.includes(food.id)} onToggle={() => toggle(food.id)} />
        ))}
      </section>

      <section className="gallery-row" aria-label="Basket, pot and dish">
        <div className="gallery-panel gallery-mint">
          <Basket ingredients={picked} />
        </div>
        <div className="gallery-panel gallery-yolk">
          <Pot ingredients={picked} mood={picked.length > 4 ? 'delighted' : 'smile'} steaming width={400} />
        </div>
        <div className="gallery-panel gallery-leaf">
          <Dish ingredients={picked} size={360} />
        </div>
      </section>

      <section className="gallery-row" aria-label="Fridge and shared pieces">
        <div className="gallery-panel gallery-oat">
          <Fridge width={560} title="An open fridge full of leftovers, with a smiling red pot beside it" />
        </div>
        <div className="gallery-pieces">
          <Button size="large">Open my fridge</Button>
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="quiet">Quiet</Button>
          <Button disabled>Disabled</Button>
          <Button size="huge">Cook it!</Button>
          <WasteBadge grams={780} />
          <BinIcon />
          <RecipeBookIcon />
        </div>
      </section>
    </main>
  );
}
