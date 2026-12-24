import { ClockIcon } from '../art/icons.jsx';
import Button from '../components/Button.jsx';
import AddFood from '../components/fridge/AddFood.jsx';
import BasketPanel from '../components/fridge/BasketPanel.jsx';
import FoodShelf from '../components/fridge/FoodShelf.jsx';
import GameScreen from '../components/GameScreen.jsx';
import { usePage } from '../lib/usePage.js';
import { useKitchen } from '../state/KitchenProvider.jsx';
import './FridgePage.css';

export default function FridgePage() {
  usePage('Fridge');
  const { urgent, later, expired, basket, hasSample, today, dispatch } = useKitchen();
  const shelf = {
    picked: basket.map((f) => f.id),
    onToggle: (id) => dispatch({ type: 'toggle', id }),
    onRemove: (id) => dispatch({ type: 'remove', id }),
  };
  const empty = urgent.length + later.length + expired.length === 0;

  return (
    <GameScreen screen="fridge" step="Add ingredients">
      <div className="fridge">
        <div className="fridge-inside">
          <div className="fridge-top">
            <h1>What needs eating?</h1>
            <AddFood today={today} onAdd={(food) => dispatch({ type: 'add', food })} />
          </div>

          <FoodShelf title="Eat these first" icon={<ClockIcon size={22} />} foods={urgent} {...shelf} />
          <FoodShelf title="Can wait a little" foods={later} {...shelf} />
          <FoodShelf title="Past its date, do not cook" foods={expired} {...shelf} />

          {empty && (
            <div className="fridge-note">
              <p>Your fridge is empty. Add what you have with the search bar.</p>
              <Button variant="quiet" onClick={() => dispatch({ type: 'fillSample', today })}>
                Fill it with sample food
              </Button>
            </div>
          )}
          {hasSample && (
            <div className="fridge-note">
              <p>This is sample food to get you started.</p>
              <Button variant="quiet" onClick={() => dispatch({ type: 'clearSample' })}>
                Clear it and add my own
              </Button>
            </div>
          )}
        </div>
        <BasketPanel
          foods={basket}
          onRemove={shelf.onToggle}
          urgentCount={urgent.length}
          onPickUrgent={() => dispatch({ type: 'pick', ids: urgent.map((f) => f.id) })}
        />
      </div>
    </GameScreen>
  );
}
