import { useKitchen } from '../state/KitchenProvider.jsx';
import './NoShoppingSwitch.css';

// Only recipes that the pot and the kitchen basics can make. The choice is shared by the Pot and Dish screens.
export default function NoShoppingSwitch() {
  const { noShopping, setNoShopping } = useKitchen();
  return (
    <button
      type="button"
      className="no-shopping"
      role="switch"
      aria-checked={noShopping}
      onClick={() => setNoShopping(!noShopping)}
    >
      <span className="no-shopping-track" aria-hidden="true" />
      <span>
        <strong>Nothing to buy</strong>
        <small>Only what I can cook right now</small>
      </span>
    </button>
  );
}
