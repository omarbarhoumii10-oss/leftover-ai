import { searchNames } from './foods.js';

// Words that name a food in the ingredients of TheMealDB. Left out: words that also mean something else in
// a recipe ("squash the tomatoes", "toast the bread", "the skin") and things made from the basics (dough, syrup).
const WORDS = `
ackee allspice almond anchovy anise annatto apple apricot artichoke asparagus aubergine avocado azafran aioli
bacon baguette banana barramundi basil bay bean beef beer beet beetroot berry biscuit blackberry blackcurrant blueberry brandy
bread breadcrumb breadfruit brie brisket broccoli broth buckwheat bulgur bun butternut buttermilk cabbage cacao cajun
callaloo caper caraway cardamom carrot cashew cassava cauliflower celeriac celery cheddar cheese cherry chestnut chicken chickpea
chile chili chilli chilly chive chocolate choi chorizo ciabatta cider cilantro cinnamon clam cocoa coconut cod conch coriander
corn cornflour cornmeal cornstarch courgette couscous cranberry cream cucumber cumin curd currant curry daikon dill duck dulse
egg eggplant fennel fenugreek feta fettuccine farfalle fig fish freekeh galangal gelatin gelatine ghee gherkin ginger goat gochujang grapefruit
gruyere gruyère haddock hake ham harissa hazelnut herb herring honey horseradish hummus jalapeno jam kabanos kale ketchup kidney
kielbasa lamb lard lasagne leek lemon lemongrass lentil lettuce lime linguine liver lobster longan macaroni mackerel mango manchego
margarine marjoram marshmallow marzipan mascarpone mayonnaise milk mint mirin miso molasses monkfish morcilla mozzarella mushroom
mussel mustard noodle nut nutmeg oat oatmeal olive onion orange oregano oxtail oyster paneer papaya paprika parmesan
parmigiano parsley parsnip passata pasta pea peach peanut pear pecan pecorino penne pilchard pineapple pistachio plantain plum polenta pomegranate pork potato prahok
prawn pretzel prosciutto prune pumpkin quark quinoa radish raisin raspberry redcurrant rhubarb rice ricotta rigatoni rocket
rosemary rum rye saffron sage salmon salsa sardine sauerkraut sausage scallion semolina sesame shallot sherry shrimp snapper sorrel soy soya
spaghetti spinach sprout squid sriracha steak stock strawberry suet sultana sumac swede sweetcorn tabasco tagliatelle tahini tamarind tapioca
taro tarragon tempeh thyme tofu tomato tortilla treacle tripe trout tuna turkey turmeric turnip vanilla veal vermicelli vinegar walnut
watercress wine worcestershire yam yeast yoghurt yogurt yuca zest zucchini
`.trim().split(/\s+/);

const PEPPERS = /\b(?:(?:bell|sweet|red|green|yellow|orange|chilli|cayenne) pepper|peppers)\b/;
const PHRASES =
  /\b(?:baking (?:powder|soda)|bicarbonate|(?:brown|icing|powdered|demerara|muscovado|palm|vanilla) sugar|self-raising|(?:puff|filo|phyllo|shortcrust) pastry|five[- ]spice|garam masala|masala|curry powder|(?:ground|whole) cloves?|bouillon|creme fraiche|crème fraîche|maple syrup|golden syrup|poppy seeds?|soda water|food colou?ring|pickles?|hot sauce|hoisin)\b/;
const TOAST = /\b(?:on|with|of) (?:\w+ )?toast\b/;
// Oils that count as the oil of the kitchen, so that "olive oil" is not read as olives.
const PLAIN_OILS = /\b(?:olive|vegetable|sunflower|rapeseed|canola) oil\b/g;

const singular = (word) => word.replace(/ies$/, 'y').replace(/(?<=o|sh|ch)es$|(?<!s|u)s$/, '');
const wordsOf = (text) => text.toLowerCase().match(/\p{L}+/gu) ?? [];
const LISTED = new Set(WORDS.map(singular));

// Foods that a text names although they are not in the pot. The basics are not in the list, so they pass.
export function strangeFoods(text, foods) {
  // The last word of a name is the food: cherry tomatoes are tomatoes, they do not bring cherries.
  const names = foods.flatMap((f) => [...wordsOf(f.name), ...searchNames(f).map((name) => wordsOf(name).at(-1))]);
  const mine = new Set(names.filter(Boolean).map(singular));
  const clean = text.toLowerCase().replace(PLAIN_OILS, 'oil');
  const strange = new Set(wordsOf(clean).map(singular).filter((word) => LISTED.has(word) && !mine.has(word)));
  if (PEPPERS.test(clean) && !mine.has('pepper')) strange.add('pepper');
  const phrase = clean.match(PHRASES);
  if (phrase) strange.add(phrase[0]);
  if (TOAST.test(clean) && !mine.has('bread')) strange.add('toast');
  return [...strange];
}
