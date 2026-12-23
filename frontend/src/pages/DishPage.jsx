import Dish from '../art/Dish.jsx';
import Button from '../components/Button.jsx';
import GameScreen from '../components/GameScreen.jsx';
import Placeholder from '../components/Placeholder.jsx';
import { usePage } from '../lib/usePage.js';

// Placeholder, built in feat/dish.
export default function DishPage() {
  usePage('Dish');
  return (
    <GameScreen step="Dish">
      <Placeholder
        art={<Dish ingredients={['rice', 'tomato', 'onion', 'spinach', 'eggs']} size={380} />}
        title="Your dish"
        action={
          <Button to="/fridge" variant="secondary">
            Back to the fridge
          </Button>
        }
      >
        Not plated yet. Soon your recipe will be revealed here.
      </Placeholder>
    </GameScreen>
  );
}
