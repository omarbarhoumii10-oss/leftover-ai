// TheMealDB has many names for one food: "Tomato", "Tomatoes", "Vine Tomatoes"...
// This lists, for each food of the game, the names that this food can stand in for.
const NAMES = {
  tomato: ['Tomato', 'Tomatoes', 'Cherry Tomatoes', 'Plum Tomatoes', 'Baby Plum Tomatoes', 'Grape Tomatoes', 'Vine Tomatoes', 'Beef Tomatoes', 'Chopped Tomatoes', 'Diced Tomatoes', 'Canned Tomatoes', 'Tinned Tomatos'],
  eggs: ['Egg', 'Eggs'],
  cheese: ['Cheese', 'Cheddar Cheese', 'Mature Cheddar', 'Gruyère', 'Gruyere Cheese', 'Gouda Cheese', 'Swiss Cheese', 'Emmentaler Cheese', 'Colby Jack Cheese', 'Monterey Jack Cheese', 'Cheese Slices'],
  rice: ['Rice', 'Basmati Rice', 'Jasmine Rice', 'Brown Rice'],
  onion: ['Onion', 'Onions', 'Red Onions', 'Chopped Onion', 'Yellow Onion'],
  chicken: ['Chicken', 'Chicken Legs', 'Chicken Drumsticks', 'Chicken Thighs', 'Chicken Breast', 'Chicken Breasts'],
  pasta: ['Farfalle', 'Bowtie Pasta', 'Macaroni', 'Spaghetti', 'Penne Rigate', 'Penne Pasta', 'Rigatoni', 'Fettuccine', 'Tagliatelle', 'Linguine Pasta', 'Paccheri Pasta', 'Pappardelle Pasta'],
  spinach: ['Spinach'],
  carrot: ['Carrots', 'Carrot'],
  mushroom: ['Mushrooms', 'Chestnut Mushroom', 'Wild Mushrooms'],
  apple: ['Apples', 'Braeburn Apples', 'Bramley Apples', 'Cooking Apples'],
  'bell-pepper': ['Red Pepper', 'Green Pepper', 'Yellow Pepper', 'Mixed Peppers', 'Sweet Red Peppers'],
  bread: ['Bread', 'White Bread', 'Stale Bread', 'Crusty Bread', 'Wholegrain Bread', 'Toast'],
  broccoli: ['Broccoli'],
  courgette: ['Courgettes', 'Zucchini'],
  ham: ['Ham', 'Deli Ham', 'Smoked Ham'],
  lemon: ['Lemon', 'Lemons', 'Unwaxed Lemon', 'Lemon Juice'],
  milk: ['Milk', 'Whole Milk', 'Semi-skimmed Milk'],
  potato: ['Potatoes', 'Small Potatoes', 'Floury Potatoes', 'Red Potatoes', 'New Potatoes', 'Baby New Potatoes', 'Russet Potato'],
  yoghurt: ['Yogurt', 'Natural Yoghurt', 'Greek Yogurt', 'Full Fat Yogurt'],
};

// A food typed by the player is looked for as written, as a singular and as a plural.
function guessNames(name) {
  const stem = name.replace(/(?<=o|sh|ch)es$|(?<!s)s$/i, '');
  return [...new Set([name, stem, `${stem}s`, `${stem}es`].map((n) => n.toLowerCase()))];
}

export const searchNames = ({ kind, name }) => (Object.hasOwn(NAMES, kind) ? NAMES[kind] : guessNames(name));

// Water, salt, pepper, oil, garlic, butter, flour and sugar are assumed to be in every kitchen.
const BASICS = [
  /^(cold |warm |boiling )?water$/,
  /^(sea |kosher |coarse )?salt$/,
  /^((ground )?black )?pepper$|^(whole black )?peppercorns$/,
  /^((extra virgin )?olive |vegetable |sunflower |rapeseed |canola |high heat cooking )?oil$/,
  /^(minced )?garlic( clove| bulb)?$/,
  /^(unsalted |salted |melted |chilled )?butter$/,
  /^(plain |all purpose |white |wheat )?flour$/,
  /^((golden )?caster |granulated |brown )?sugar$/,
];

export const isBasic = (ingredient) => BASICS.some((basic) => basic.test(ingredient.toLowerCase()));
