import { MotionConfig, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import Pot from '../art/Pot.jsx';
import Button from '../components/Button.jsx';
import GameScreen from '../components/GameScreen.jsx';
import Placeholder from '../components/Placeholder.jsx';
import PotScene from '../components/pot/PotScene.jsx';
import SmellsLike from '../components/pot/SmellsLike.jsx';
import TrayItem from '../components/pot/TrayItem.jsx';
import { foodName } from '../../../shared/catalog.js';
import { potMessage } from '../lib/pot.js';
import { usePage } from '../lib/usePage.js';
import { useKitchen } from '../state/KitchenProvider.jsx';
import { useRecipes } from '../state/useRecipes.js';
import './PotPage.css';

const COOKING_TIME = 1300;

const isInside = (element, { clientX, clientY }) => {
  const box = element.getBoundingClientRect();
  return clientX >= box.left && clientX <= box.right && clientY >= box.top && clientY <= box.bottom;
};

export default function PotPage() {
  usePage('Pot');
  const { basket } = useKitchen();
  if (basket.length > 0) return <Kitchen />;
  return (
    <GameScreen screen="pot" step="Add ingredients">
      <Placeholder
        art={<Pot steaming width={420} />}
        title="Nothing to cook yet"
        action={<Button to="/fridge">Open my fridge</Button>}
      >
        Pick some food in your fridge first, then bring it here.
      </Placeholder>
    </GameScreen>
  );
}

function Kitchen() {
  const { basket, pot, dispatch, noShopping } = useKitchen();
  const { status, error, recipes, hidden, retry } = useRecipes(pot, noShopping);
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const [heldId, setHeldId] = useState(null);
  const [hungry, setHungry] = useState(false);
  const [cooking, setCooking] = useState(false);
  const stage = useRef(null);
  const zone = useRef(null);
  const trail = useRef(null);
  const trailStart = useRef(null);

  useEffect(() => {
    if (!cooking) return undefined;
    const timer = setTimeout(() => navigate('/dish'), reducedMotion ? 0 : COOKING_TIME);
    return () => clearTimeout(timer);
  }, [cooking, navigate, reducedMotion]);

  // The food to eat first comes first in the tray.
  const tray = [...basket].sort((a, b) => a.daysLeft - b.daysLeft);
  const inPot = new Set(pot.map((f) => f.id));
  const waiting = tray.filter((f) => !inPot.has(f.id));
  const { title, text } = potMessage(pot.length, waiting.map(foodName));

  function hold(food, slot) {
    const from = slot.getBoundingClientRect();
    const origin = stage.current.getBoundingClientRect();
    trailStart.current = { x: from.left + from.width / 2 - origin.left, y: from.top - origin.top };
    setHeldId(food.id);
  }

  // Runs on every pointer move: the trail is drawn without rendering the page again.
  function move(event) {
    setHungry(isInside(zone.current, event));
    const origin = stage.current.getBoundingClientRect();
    const start = trailStart.current;
    const x = event.clientX - origin.left;
    const y = event.clientY - origin.top;
    const bend = (y - start.y) * -0.35;
    trail.current?.setAttribute(
      'd',
      `M${start.x} ${start.y} Q${Math.max(start.x, x) + bend} ${(start.y + y) / 2} ${x} ${y}`,
    );
  }

  function drop(food, event) {
    const landed = isInside(zone.current, event);
    setHeldId(null);
    setHungry(false);
    if (landed) dispatch({ type: 'putInPot', id: food.id });
    return landed;
  }

  return (
    <GameScreen screen="pot" step={waiting.length ? 'Add ingredients' : 'Cook'}>
      <MotionConfig reducedMotion="user">
        <div ref={stage} className="pot-stage">
          <div className="pot-words" aria-live="polite">
            <h1>{title}</h1>
            <p>{text}</p>
          </div>

          <PotScene ref={zone} ingredients={pot.map((f) => f.kind)} hungry={hungry} cooking={cooking} />

          <svg className="pot-trail" aria-hidden="true">
            {heldId !== null && <path ref={trail} />}
          </svg>

          <ul className={tray.length > 6 ? 'tray tray-many' : 'tray'} aria-label="Your ingredients">
            {tray.map((food) => (
              <TrayItem
                key={food.id}
                food={food}
                inPot={inPot.has(food.id)}
                held={heldId === food.id}
                disabled={cooking}
                onHold={(slot) => hold(food, slot)}
                onMove={move}
                onDrop={(event) => drop(food, event)}
                onPress={() => dispatch({ type: inPot.has(food.id) ? 'takeOutOfPot' : 'putInPot', id: food.id })}
              />
            ))}
          </ul>

          <div className="pot-side">
            <SmellsLike pot={pot} total={tray.length} status={status} error={error} recipes={recipes} hidden={hidden} onRetry={retry} />
            <Button size="huge" className="pot-cook" disabled={pot.length === 0 || cooking} onClick={() => setCooking(true)}>
              {cooking ? 'Cooking…' : 'Cook it!'}
            </Button>
          </div>
        </div>
      </MotionConfig>
    </GameScreen>
  );
}
