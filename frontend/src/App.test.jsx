import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { expect, test } from 'vitest';
import App from './App.jsx';

const open = (path) =>
  renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  );

test.each([
  ['/', 'Waste nothing.'],
  ['/recipes', 'Saved recipes'],
  ['/impact', 'Nothing saved yet.'],
  ['/about', 'About LeftoverAI'],
  ['/fridge', 'What needs eating?'],
  ['/pot', 'Nothing to cook yet'],
  ['/dish', 'Your plate is empty'],
  ['/nope', 'Nothing on this shelf'],
])('%s shows "%s"', (path, heading) => {
  const html = open(path);
  expect(html).toContain(heading);
  expect(html.match(/<h1/g)).toHaveLength(1);
});

test('the screens lead to the fridge', () => {
  expect(open('/')).toMatch(/<a[^>]*href="\/fridge"[^>]*>Open my fridge/);
  expect(open('/dish')).toMatch(/<a[^>]*href="\/fridge"/);
});

test('an empty basket cannot go to the pot', () => {
  expect(open('/fridge')).toMatch(/<button[^>]*disabled=""[^>]*>Take it to the pot/);
  expect(open('/pot')).toMatch(/<a[^>]*href="\/fridge"[^>]*>Open my fridge/);
});

test('the impact starts at zero, with every badge locked', () => {
  const html = open('/impact');
  expect(html.match(/Locked: /g)).toHaveLength(6);
  expect(html).toContain('Leftover rookie');
  expect(html).toContain('estimates, not measurements');
  expect(open('/')).not.toContain('so far');
  expect(open('/')).toMatch(/<a[^>]*href="\/impact"[^>]*>My impact/);
});

test('the current screen is marked in the navigation', () => {
  expect(open('/about')).toMatch(/<a[^>]*aria-current="page"[^>]*href="\/about"/);
  expect(open('/pot')).toMatch(/<li[^>]*aria-current="step"[^>]*>Add ingredients/);
  expect(open('/dish')).toMatch(/<li[^>]*aria-current="step"[^>]*>Cook/);
});
