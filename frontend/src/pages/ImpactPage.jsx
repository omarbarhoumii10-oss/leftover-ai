import BadgeArt from '../art/BadgeArt.jsx';
import Button from '../components/Button.jsx';
import Header from '../components/Header.jsx';
import { euros, weight } from '../lib/format.js';
import {
  BADGES,
  CO2_KG_PER_KG,
  co2GramsSaved,
  EUROS_PER_KG,
  eurosSaved,
  LEVELS,
  levelOf,
} from '../lib/impact.js';
import { usePage } from '../lib/usePage.js';
import { useKitchen } from '../state/KitchenProvider.jsx';
import './ImpactPage.css';

const longDate = (day) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

function Level({ grams }) {
  const { number, name, next, progress } = levelOf(grams);
  return (
    <section className="impact-level" aria-labelledby="impact-level">
      <p>
        Level {number} of {LEVELS.length}
      </p>
      <h2 id="impact-level">{name}</h2>
      <div
        className="impact-bar"
        role="progressbar"
        aria-label={next ? `Progress to ${next.name}` : 'Last level reached'}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.floor(progress * 100)}
      >
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <p>{next ? `${weight(next.from - grams)} to go before ${next.name}` : 'You have reached the last level!'}</p>
    </section>
  );
}

function Badge({ badge, impact }) {
  const { id, name, text, count, goal, unit } = badge;
  const earnedOn = impact.badges[id];
  return (
    <li className={earnedOn ? 'impact-badge' : 'impact-badge impact-badge-locked'}>
      <BadgeArt id={id} />
      <h3>{name}</h3>
      <p>{text}</p>
      <p className="impact-badge-state">
        {earnedOn ? `Earned on ${longDate(earnedOn)}` : `Locked: ${Math.min(impact[count], goal)} of ${goal} ${unit}`}
      </p>
    </li>
  );
}

export default function ImpactPage() {
  usePage('My impact');
  const { impact } = useKitchen();
  const { grams, dishes, badges } = impact;
  return (
    <>
      <Header />
      <main className="impact">
        <h1>My impact</h1>
        {dishes === 0 && (
          <div className="impact-start">
            <p>Nothing saved yet. Cook a dish with your own food, then press “I cooked it!”.</p>
            <Button to="/fridge">Open my fridge</Button>
          </div>
        )}
        <div className="impact-top">
          <dl className="impact-totals">
            <div>
              <dt>Food saved</dt>
              <dd>~{weight(grams)}</dd>
            </div>
            <div>
              <dt>Money saved</dt>
              <dd>~{euros(eurosSaved(grams))}</dd>
            </div>
            <div>
              <dt>
                CO<sub>2</sub> avoided
              </dt>
              <dd>~{weight(co2GramsSaved(grams))}</dd>
            </div>
          </dl>
          <Level grams={grams} />
        </div>
        <section aria-labelledby="impact-badges">
          <h2 id="impact-badges">
            Badges: {Object.keys(badges).length} of {BADGES.length}
          </h2>
          <ul className="impact-badges">
            {BADGES.map((badge) => (
              <Badge key={badge.id} badge={badge} impact={impact} />
            ))}
          </ul>
        </section>
        <section className="impact-note" aria-labelledby="impact-note">
          <h2 id="impact-note">How it is counted</h2>
          <p>
            These are estimates, not measurements. The weight adds up what your dishes used, with an average weight per
            food. Money is about €{EUROS_PER_KG} per kg saved, and CO<sub>2</sub> about {CO2_KG_PER_KG} kg per kg saved,
            whatever the food: cheese is worth more and carrots less. It assumes the food would have been thrown away.
          </p>
          <p>Sample food and unclear quantities do not count. Everything stays in this browser: clearing its data starts again from zero.</p>
        </section>
      </main>
    </>
  );
}
