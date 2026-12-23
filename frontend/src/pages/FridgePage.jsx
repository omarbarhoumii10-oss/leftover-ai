import Basket from '../art/Basket.jsx';
import Button from '../components/Button.jsx';
import GameScreen from '../components/GameScreen.jsx';
import Placeholder from '../components/Placeholder.jsx';
import { usePage } from '../lib/usePage.js';

// Placeholder, built in feat/fridge.
export default function FridgePage() {
  usePage('Fridge');
  return (
    <GameScreen step="Fridge">
      <Placeholder
        art={<Basket ingredients={['tomato', 'eggs', 'rice', 'onion', 'spinach']} />}
        title="What needs eating?"
        action={<Button to="/pot">Take it to the pot</Button>}
      >
        This screen is still being stocked. Soon you will pick your leftovers here.
      </Placeholder>
    </GameScreen>
  );
}
