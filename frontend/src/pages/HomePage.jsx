import { Link } from 'react-router';
import Fridge from '../art/Fridge.jsx';
import { BinIcon, RecipeBookIcon } from '../art/icons.jsx';
import Ingredient from '../art/Ingredient.jsx';
import Button from '../components/Button.jsx';
import Header from '../components/Header.jsx';
import { weight } from '../lib/format.js';
import { usePage } from '../lib/usePage.js';
import { useKitchen } from '../state/KitchenProvider.jsx';
import './HomePage.css';

const FEATURES = [
  { icon: <Ingredient id="rice" size={56} />, title: 'Use what you have', text: 'No shopping trip' },
  { icon: <BinIcon />, title: 'Zero waste', text: 'Oldest food goes first' },
  { icon: <RecipeBookIcon />, title: 'AI recipes', text: 'For odd fridges' },
];

export default function HomePage() {
  usePage();
  const { impact } = useKitchen();
  return (
    <div className="home">
      <Header />
      <main className="home-stage">
        <div className="home-intro">
          <h1>
            Turn your leftovers into dinner. <span>Waste nothing.</span>
          </h1>
          <p>Pick what’s in your fridge, drop it in the pot, and get a recipe that uses it up.</p>
          <Button to="/fridge" size="large">
            Open my fridge
          </Button>
          {impact.grams > 0 && (
            <Link to="/impact" className="home-impact">
              You have saved ~{weight(impact.grams)} of food so far
            </Link>
          )}
        </div>
        <Fridge
          className="home-fridge"
          title="An open fridge full of leftovers, with a smiling red cooking pot beside it"
        />
        <ul className="home-features">
          {FEATURES.map(({ icon, title, text }) => (
            <li key={title}>
              {icon}
              <div>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
