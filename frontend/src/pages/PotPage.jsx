import Pot from '../art/Pot.jsx';
import Button from '../components/Button.jsx';
import GameScreen from '../components/GameScreen.jsx';
import Placeholder from '../components/Placeholder.jsx';
import { usePage } from '../lib/usePage.js';
import { useKitchen } from '../state/KitchenProvider.jsx';

// Placeholder, built in feat/pot.
export default function PotPage() {
  usePage('Pot');
  const { basket } = useKitchen();
  const empty = basket.length === 0;
  return (
    <GameScreen step="Pot">
      <Placeholder
        art={<Pot ingredients={basket.map((f) => f.kind)} steaming={!empty} width={420} />}
        title="Into the pot"
        action={empty ? <Button to="/fridge">Open my fridge</Button> : <Button to="/dish">Cook it!</Button>}
      >
        {empty
          ? 'Nothing to cook yet. Pick some food in your fridge first.'
          : 'The pot is warming up. Soon you will drag your ingredients in here.'}
      </Placeholder>
    </GameScreen>
  );
}
