import { renderToStaticMarkup as render } from 'react-dom/server';
import { expect, test } from 'vitest';
import { CATALOG } from '../../../shared/catalog.js';
import Dish, { DISH_LOOKS } from './Dish.jsx';
import { Piece } from './foodPieces.jsx';
import Ingredient from './Ingredient.jsx';
import { DRAWN_INGREDIENTS } from './ingredientArt.jsx';
import Pot, { fillPot, POT_PLACES } from './Pot.jsx';

test('every drawn ingredient changes the dish', () => {
  const empty = render(<Dish />);
  for (const id of DRAWN_INGREDIENTS) expect(render(<Dish ingredients={[id]} />), id).not.toBe(empty);
});

test('every food of the catalog has a drawing', () => {
  expect(CATALOG.map((c) => c.kind).sort()).toEqual([...DRAWN_INGREDIENTS].sort());
});

test('every food shows on every kind of dish, even with all the others', () => {
  // Drawn as the plate itself, not as pieces.
  const beds = { skillet: ['rice'], pasta: ['rice'], toast: ['bread'] };
  const drawing = (id) => render(<Piece id={id} x={0} y={0} />).replace(/^<g[^>]*>|<\/g>$/g, '');
  for (const look of DISH_LOOKS) {
    const full = render(<Dish look={look} eggs="boiled" ingredients={DRAWN_INGREDIENTS} size={82} />);
    expect(full).not.toMatch(/NaN|undefined/);
    const eggs = look === 'scramble' || look === 'omelette' ? [] : ['eggs boiled'];
    const pieces = [...DRAWN_INGREDIENTS.filter((id) => id !== 'eggs' && !beds[look]?.includes(id)), ...eggs];
    for (const id of pieces) expect(full.includes(drawing(id)), `${id} on ${look}`).toBe(true);
  }
});

test('a dish never shows food it does not have', () => {
  const plain = render(<Dish ingredients={['tomato']} />);
  for (const look of ['toast', 'omelette', 'scramble', 'pasta', 'constructor']) {
    expect(render(<Dish look={look} ingredients={['tomato']} />), look).toBe(plain);
  }
  expect(render(<Dish look="toast" ingredients={['bread', 'tomato']} />)).not.toBe(render(<Dish ingredients={['bread', 'tomato']} />));
});

test('an unknown ingredient still gets a picture', () => {
  const box = render(<Ingredient id="other:leek" />);
  expect(box).toContain('<rect');
  // Names inherited from Object must not be taken for drawings.
  expect(render(<Ingredient id="constructor" />)).toBe(box);
  expect(render(<Dish ingredients={['other:leek']} />)).not.toBe(render(<Dish />));
});

test('the dish looks the same on every render', () => {
  const dish = <Dish ingredients={['rice', 'cheese']} />;
  expect(render(dish)).toBe(render(dish));
});

test('a full pot keeps the latest ingredients', () => {
  const ids = Array.from({ length: POT_PLACES + 2 }, (_, i) => `food-${i}`);
  const shown = fillPot(ids).map((item) => item.id);
  expect(shown).toHaveLength(POT_PLACES);
  expect(shown).toContain(ids.at(-1));
  expect(shown).not.toContain('food-0');
});

test('two pots on one page do not share a clip path', () => {
  const ids = [...render(<><Pot /><Pot /></>).matchAll(/<clipPath id="([^"]+)"/g)].map((match) => match[1]);
  expect(new Set(ids).size).toBe(2);
});

test('pictures are decorative unless they have a title', () => {
  expect(render(<Pot />)).toContain('aria-hidden="true"');
  expect(render(<Pot title="A pot" />)).toContain('aria-label="A pot"');
});
