import { useEffect, useRef } from 'react';
import BadgeArt from '../../art/BadgeArt.jsx';
import { listNames } from '../../lib/dish.js';
import { weight } from '../../lib/format.js';
import { BADGES, levelOf } from '../../lib/impact.js';
import Button from '../Button.jsx';
import DishScene from './DishScene.jsx';

function whyNothing({ hasSample }) {
  return hasSample
    ? 'This dish used sample food, so it does not count. Add your own food to grow your impact.'
    : 'The recipe does not say clearly how much it uses, so nothing was counted.';
}

// The dish has been cooked: what it adds to the impact, and a way back.
export default function Cooked({ last, total, onUndo }) {
  const { recipe, grams, hasSample, unsure, before } = last;
  const badges = BADGES.filter((badge) => last.badges.includes(badge.id));
  const level = levelOf(before.impact.grams + grams);
  const isNewLevel = level.number > levelOf(before.impact.grams).number;

  const heading = useRef(null);
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current.focus({ preventScroll: true });
  }, []);

  return (
    <div className="dish">
      <div className="dish-show">
        <h1 className={recipe.name.length > 28 ? 'dish-long-name' : undefined}>{recipe.name}</h1>
        <DishScene name={recipe.name} uses={recipe.uses} grams={grams} />
      </div>
      <section className="recipe cooked" aria-labelledby="cooked-title">
        <h2 id="cooked-title" ref={heading} tabIndex={-1}>
          {grams > 0 ? `${weight(grams)} saved. Well done!` : 'Enjoy your meal!'}
        </h2>
        {grams > 0 ? <p>You have saved {weight(total)} of food so far.</p> : <p>{whyNothing(last)}</p>}
        {grams > 0 && hasSample && <p>The sample food in this dish does not count.</p>}
        {isNewLevel && (
          <p className="cooked-level">
            New level: <strong>{level.name}</strong>
          </p>
        )}
        {badges.length > 0 && (
          <ul className="cooked-badges" aria-label="New badges">
            {badges.map(({ id, name }) => (
              <li key={id}>
                <BadgeArt id={id} size={88} />
                <strong>{name}</strong>
              </li>
            ))}
          </ul>
        )}
        {unsure.length > 0 && (
          <p>
            Still in your fridge, because the recipe does not say clearly how much it uses: {listNames(unsure)}. Remove
            what you have finished.
          </p>
        )}
        <div className="cooked-actions">
          <Button to="/impact">See my impact</Button>
          <Button to="/fridge" variant="quiet">
            Back to the fridge
          </Button>
          <Button variant="quiet" onClick={onUndo}>
            Undo
          </Button>
        </div>
        <p className="cooked-note">What you cooked has left your fridge. You can undo until you change your fridge or your basket.</p>
      </section>
    </div>
  );
}
