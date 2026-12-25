// Foods the app knows. `days` is only the use-by date suggested when adding one: the player can change it.
// `grams` is the average weight of one unit, used to estimate the food saved.
// Each one has a drawing. Any other food typed by the player is shown as a leftover box.
export const CATALOG = [
  { kind: 'tomato', one: 'Tomato', many: 'Tomatoes', unit: 'piece', grams: 120, days: 4 },
  { kind: 'eggs', one: 'Egg', many: 'Eggs', unit: 'piece', grams: 60, days: 14 },
  { kind: 'cheese', one: 'Cheese', unit: 'block', grams: 200, days: 7 },
  { kind: 'rice', one: 'Cooked rice', unit: 'bowl', grams: 250, days: 1, aliases: ['rice'] },
  { kind: 'onion', one: 'Onion', many: 'Onions', unit: 'piece', grams: 110, days: 14, aliases: ['red onion', 'red onions'] },
  { kind: 'chicken', one: 'Chicken', unit: 'drumstick', grams: 110, days: 1, aliases: ['chicken drumstick', 'chicken drumsticks'] },
  { kind: 'pasta', one: 'Pasta', unit: 'bag', grams: 500, days: 180 },
  { kind: 'spinach', one: 'Spinach', unit: 'handful', grams: 60, days: 2 },
  { kind: 'carrot', one: 'Carrot', many: 'Carrots', unit: 'piece', grams: 70, days: 10 },
  { kind: 'mushroom', one: 'Mushroom', many: 'Mushrooms', unit: 'piece', grams: 18, days: 3 },
  { kind: 'apple', one: 'Apple', many: 'Apples', unit: 'piece', grams: 150, days: 14 },
  { kind: 'bell-pepper', one: 'Bell pepper', many: 'Bell peppers', unit: 'piece', grams: 150, days: 6, aliases: ['pepper', 'peppers'] },
  { kind: 'bread', one: 'Bread', unit: 'slice', grams: 40, days: 3 },
  { kind: 'broccoli', one: 'Broccoli', unit: 'piece', grams: 300, days: 4 },
  { kind: 'courgette', one: 'Courgette', many: 'Courgettes', unit: 'piece', grams: 200, days: 6, aliases: ['zucchini', 'zucchinis'] },
  { kind: 'ham', one: 'Ham', unit: 'slice', grams: 30, days: 3 },
  { kind: 'lemon', one: 'Lemon', many: 'Lemons', unit: 'piece', grams: 100, days: 7 },
  { kind: 'milk', one: 'Milk', unit: 'carton', grams: 1000, days: 4 },
  { kind: 'potato', one: 'Potato', many: 'Potatoes', unit: 'piece', grams: 150, days: 21 },
  { kind: 'yoghurt', one: 'Yoghurt', many: 'Yoghurts', unit: 'pot', grams: 125, days: 7, aliases: ['yogurt', 'yogurts'] },
];

const byName = new Map(
  CATALOG.flatMap((item) => [item.one, item.many, ...(item.aliases ?? [])].filter(Boolean).map((n) => [n.toLowerCase(), item])),
);
const byKind = new Map(CATALOG.map((item) => [item.kind, item]));

export const MIN_AMOUNT = 0.5;
export const MAX_AMOUNT = 99;
export const MAX_NAME = 40;

const NUMBER_WORDS = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 };
const UNITS = ['bag', 'block', 'bowl', 'carton', 'drumstick', 'handful', 'piece', 'portion', 'pot', 'slice'];

const QUANTITY = /^(half(?: an?)?|½|1\/2|\d+(?:[.,]\d+)?|an?|one|two|three|four|five|six)\s+(.+)$/i;
const UNIT = new RegExp(`^(${UNITS.join('|')})s?\\s+(?:of\\s+)?(.+)$`, 'i');

function readAmount(text) {
  if (/^(half|½|1\/2)/i.test(text)) return 0.5;
  const amount = NUMBER_WORDS[text.toLowerCase()] ?? Number(text.replace(',', '.'));
  return Math.min(MAX_AMOUNT, Math.max(MIN_AMOUNT, amount));
}

// Reads what the player typed, such as "half a lemon", "3 eggs" or "2 slices of ham".
// Returns null when there is no name in it.
export function parseFood(input) {
  let name = input.trim().replace(/\s+/g, ' ');
  let amount = 1;
  let unit;

  const quantity = name.match(QUANTITY);
  if (quantity) {
    amount = readAmount(quantity[1]);
    name = quantity[2];
    const measured = name.match(UNIT);
    if (measured) {
      unit = measured[1].toLowerCase();
      name = measured[2];
    }
  }

  name = name.slice(0, MAX_NAME).trim();
  if (!/\p{L}/u.test(name)) return null;

  const known = byName.get(name.toLowerCase());
  if (known) return { kind: known.kind, name: known.one, amount, unit: unit ?? known.unit, days: known.days };
  return {
    kind: `other:${name.toLowerCase()}`,
    name: name[0].toUpperCase() + name.slice(1),
    amount,
    unit: unit ?? 'piece',
    days: 3,
  };
}

// Average weight of one unit. Anything unknown counts as a 100 g portion.
export function unitGrams({ kind, unit }) {
  const known = byKind.get(kind);
  return known?.unit === unit ? known.grams : 100;
}

// "Tomatoes" for several, "Tomato" for one.
export function foodName({ kind, name, amount, unit }) {
  const known = byKind.get(kind);
  if (!known) return name;
  return unit === 'piece' && amount > 1 ? (known.many ?? known.one) : known.one;
}

export function quantityLabel({ amount: exact, unit }) {
  // Cooking can leave a part of a unit, such as 0.92 tomato.
  const amount = Math.max(0.1, Math.round(exact * 10) / 10);
  if (unit === 'piece') return amount === 0.5 ? 'Half left' : `${amount} left`;
  if (amount === 0.5) return `Half a ${unit}`;
  return `${amount} ${unit}${amount > 1 ? 's' : ''}`;
}
