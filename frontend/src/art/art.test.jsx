import { renderToStaticMarkup as render } from 'react-dom/server';
import { expect, test } from 'vitest';
import Dish from './Dish.jsx';
import Ingredient from './Ingredient.jsx';
import { DRAWN_INGREDIENTS } from './ingredientArt.jsx';
import Pot, { fillPot, POT_PLACES } from './Pot.jsx';

test('every drawn ingredient changes the dish', () => {
  const empty = render(<Dish />);
  for (const id of DRAWN_INGREDIENTS) expect(render(<Dish ingredients={[id]} />), id).not.toBe(empty);
});

test('an unknown ingredient still gets a picture', () => {
  const box = render(<Ingredient id="lemon" />);
  expect(box).toContain('<rect');
  // Names inherited from Object must not be taken for drawings.
  expect(render(<Ingredient id="constructor" />)).toBe(box);
  expect(render(<Dish ingredients={['lemon']} />)).not.toBe(render(<Dish />));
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
