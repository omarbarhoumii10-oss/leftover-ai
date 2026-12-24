import Dish from '../art/Dish.jsx';
import Button from '../components/Button.jsx';
import GameScreen from '../components/GameScreen.jsx';
import Placeholder from '../components/Placeholder.jsx';
import { usePage } from '../lib/usePage.js';
import { useKitchen } from '../state/KitchenProvider.jsx';

// Placeholder, built in feat/dish.
export default function DishPage() {
  usePage('Dish');
  const { pot } = useKitchen();
  return (
    <GameScreen screen="dish" step="Enjoy!">
      <Placeholder
        art={<Dish ingredients={pot.map((f) => f.kind)} size={380} />}
        title="Your dish"
        action={
          <Button to="/fridge" variant="secondary">
            Back to the fridge
          </Button>
        }
      >
        {pot.length > 0
          ? 'This is what you put in the pot. Soon the full recipe will be revealed here.'
          : 'The plate is empty. Put something in the pot first.'}
      </Placeholder>
    </GameScreen>
  );
}
