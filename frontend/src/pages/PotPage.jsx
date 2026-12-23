import Pot from '../art/Pot.jsx';
import Button from '../components/Button.jsx';
import GameScreen from '../components/GameScreen.jsx';
import Placeholder from '../components/Placeholder.jsx';
import { usePage } from '../lib/usePage.js';

// Placeholder, built in feat/pot.
export default function PotPage() {
  usePage('Pot');
  return (
    <GameScreen step="Pot">
      <Placeholder
        art={<Pot ingredients={['rice', 'eggs', 'onion', 'spinach']} steaming width={420} />}
        title="Into the pot"
        action={<Button to="/dish">Cook it!</Button>}
      >
        The pot is warming up. Soon you will drag your ingredients in here.
      </Placeholder>
    </GameScreen>
  );
}
