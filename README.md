# LeftoverAI

Turn your leftovers into dinner. Waste nothing.

LeftoverAI is a small cooking game against food waste. You pick what is left in your fridge, drag it into a smiling pot, and get a recipe that uses it up.

![LeftoverAI mockup](docs/design/leftoverai-mockup.png)

> Status: playable from the fridge to a real recipe from TheMealDB. Gemini writes a detailed recipe for the exact content of the pot, and TheMealDB steps in when it cannot. Cooked dishes add up to a total with levels and badges. Saved recipes and cooking mode are next. The game is built branch by branch, see the [roadmap](#roadmap).

## What makes it different

### 1. Eat the urgent food first

Every ingredient has a use-by date. The ones to eat today or tomorrow stand out in the fridge, and recipes that use them rank first.

| Time left      | Urgency points |
|----------------|----------------|
| Today          | 5 |
| Tomorrow       | 4 |
| 2 to 3 days    | 3 |
| 4 to 7 days    | 2 |
| More than that | 1 |

```
priority = urgency points of the ingredients the recipe uses
         / urgency points of all the chosen ingredients
```

Recipes are sorted in this order:

1. the urgency points of the food to eat today or tomorrow that the recipe uses
2. its priority: a recipe that uses everything scores 100%
3. the fewest ingredients to buy, the basics listed [below](#3-zero-shopping-mode) aside

So a recipe that saves today's tomatoes always comes before one that uses three foods that can wait. Food past its date is flagged and left out of the suggestions.

### 2. See your impact, earn badges

The My impact page shows a running total of food saved (g), money saved (€) and CO2 avoided, with a level and badges. It is stored in the browser with `localStorage`: no account, but clearing the browser data resets it.

The impact counts when the player presses "I cooked it!" at the end of a recipe, not when a recipe is opened. The food used then leaves the fridge, so the same tomato can never count twice. "Undo" gives the food back and takes the impact back, until the fridge or the basket changes.

| Level | Food saved |
|-------|------------|
| Leftover rookie | 0 g |
| Fridge scout | 500 g |
| Waste fighter | 2 kg |
| Anti-waste chef | 5 kg |
| Fridge master | 10 kg |

| Badge | Earned when |
|-------|-------------|
| First dish | one dish is cooked |
| Last-minute hero | a food is cooked on its last day |
| 1 kg saved, 5 kg saved | the total reaches it |
| Zero shopping x10 | 10 dishes that need no shopping are cooked with the switch on |
| 7 days without waste | no food goes past its date in the fridge for 7 full days in a row |

- The sample food of a new fridge is not real: cooking it adds nothing.
- The days when the game is closed count for the 7 days, as the dates are enough to check them. Days with an empty fridge, or only sample food, are skipped. Throwing away food past its date starts the row again.
- A badge stays once earned, unless "Undo" takes back the dish that earned it.

### 3. Zero shopping mode

A switch on the Pot and Dish screens that only shows recipes you can cook right now with what is in the pot. The choice is saved in the browser. These basics are assumed to be in the kitchen: water, salt, pepper, oil, garlic, butter, flour and sugar. Anything else missing hides the recipe.

The promise is strict, so a recipe is hidden unless it is certain:

- every ingredient is in the pot or in the basics
- the pot holds enough of it, counted with the [average weights](#food-saved) below: a recipe with four eggs is hidden if you have two
- a measure that cannot be compared, such as "1 cup" of tomatoes, hides the recipe too

Few recipes of TheMealDB pass: none out of 790 with the ten sample foods. Gemini does most of the work here. Its recipes never need shopping, whatever the switch says: the backend checks the ingredient list and the quantities, and refuses a recipe whose text names a common food that is not in it. That last check uses a word list, so it can miss a rare food.

## How it plays

1. **Home**: open the fridge.
2. **Fridge**: pick ingredients. Each one shows its quantity and how soon it must be eaten, the urgent ones first.
3. **Pot**: drag them into the pot and watch the "Smells like" preview change. Switch on zero shopping if you like, then press "Cook it!".
4. **Dish**: the recipe is revealed with its steps and the food saved. Press "I cooked it!" to grow your impact, or try another recipe.

## Architecture

```
┌────────────────────────┐   /api   ┌─────────────────────┐  1. write    ┌───────────┐
│ React + Vite           │ ───────► │ Node + Express      │ ───────────► │ Gemini    │
│ Framer Motion          │ ◄─────── │ holds the Gemini key│              └───────────┘
└────────────────────────┘          │                     │  2. fallback ┌───────────┐
                                    │                     │ ───────────► │ TheMealDB │
                                    └─────────────────────┘              └───────────┘
```

"Smells like", on the Pot screen, shows the best recipe of TheMealDB. "Cook it!" then asks Gemini for a recipe written for this very pot. The player can look at the recipes of TheMealDB while waiting, and gets the best one if Gemini fails.

### Recipes from TheMealDB

Its free tier filters by one ingredient at a time and refuses bursts of requests, so the backend reads the whole recipe book (26 requests, about 790 recipes), keeps it in memory for a day, and matches the ingredients itself. The first search after a start takes a second or two.

`POST /api/recipes/search` takes `{ "foods": [{ "kind": "tomato", "name": "Tomato", "amount": 2, "unit": "piece", "daysLeft": 0 }], "noShopping": false }` and answers with up to five `recipes`, best first. With `noShopping`, `hidden` is the number of recipes left out. An empty list means that nothing matches, a 502 that TheMealDB did not answer.

The plate is a drawing of the recipe: a stir-fry, scrambled eggs, an omelette, a toast, a soup, pasta or a salad, with the food it uses and nothing else. Gemini says which one it is. For TheMealDB, it is read from the name and the steps, so it can be wrong. The 20 foods of the catalog have their own drawing, any other food is shown as plain dice.

TheMealDB gives free text and no duration. The backend cuts the text into steps and reads the times written in it. A step without a time gets an estimate, shown with "about".

### Recipes from Gemini

`POST /api/recipes/ai` takes the same `foods` and answers with one `recipe` in the same format. It took about 20 seconds in our tests. The main model, `gemini-3.8-flash`, gets 28 seconds. If it hangs or fails, `gemini-3.5-flash-lite` takes over: less inspired, but it answers in a few seconds.

Gemini must answer in a fixed JSON format: how to cut, how hot, how long, and the sign that each step is done. The backend then refuses a recipe that lists anything else than the pot and the basics, uses more than there is, or leaves out food to eat today or tomorrow. It cannot check every word of the steps, so the screen says that an AI wrote them.

| Error | Meaning |
|-------|---------|
| `ai-off` | No key in `backend/.env` |
| `ai-key` | Google refuses the key |
| `ai-quota` | The quota of the key is used up |
| `ai-busy` | Google is overloaded |
| `ai-timeout` | No answer in time from either model, 45 seconds in all |
| `ai-not-food` | Something in the pot cannot be eaten |
| `ai-bad-answer` | The recipe did not pass the checks |
| `ai-unavailable` | Anything else, such as no connection |

The error is the one of the last model tried.

The backend keeps the recipe of a pot for a day to save the quota. Only the food list is sent to Google. The key stays in the backend: it is never sent to the browser nor written in the logs.

## How the impact is estimated

### Food saved

```
waste saved = sum of (quantity used × average weight of one unit)
```

Only ingredients that the final recipe uses are counted, up to what the recipe asks for: one egg out of two saves 60 g. When a measure cannot be compared ("2 cups", "1 tin"), that food does not count and stays in the fridge. An ingredient that was in the pot but is not in the recipe saves nothing.

| Ingredient  | Unit       | Average weight |
|-------------|------------|----------------|
| Tomato      | 1 piece    | 120 g |
| Egg         | 1 piece    | 60 g  |
| Cooked rice | 1 bowl     | 250 g |
| Onion       | 1 piece    | 110 g |
| Spinach     | 1 handful  | 60 g  |
| Cheese      | 1 block    | 200 g |
| Chicken     | 1 drumstick| 110 g |
| Pasta       | 1 bag      | 500 g |
| Carrot      | 1 piece    | 70 g  |
| Mushroom    | 1 piece    | 18 g  |
| Anything else | 1 portion | 100 g |

The other foods the app knows (apples, bread, milk...) have their weight in `shared/catalog.js`.

Example: 2 tomatoes, 2 eggs, 1 bowl of rice, 1 onion and 1 handful of spinach give 240 + 120 + 250 + 110 + 60 = **780 g**.

These are rounded estimates, not measurements.

### Money and CO2

```
money saved = food saved × €3 per kg
CO2 avoided = food saved × 2.5 kg per kg
```

One average for all foods: cheese is worth more, carrots less. Both values are at the top of `frontend/src/lib/impact.js`. Results are rounded down and always shown with "~". They assume that the food would have been thrown away.

- **CO2**: the FAO estimates 3.3 Gt of CO2 equivalent for 1.3 Gt of edible food wasted in the world, so about 2.5 kg per kg ([FAO, 2013](https://fao.org/4/i3347e/i3347e.pdf)). The 3.3 Gt also cover parts that are not edible: counted on all 1.6 Gt, it would be about 2.1.
- **Money**: a round figure for shop prices. For comparison, ADEME values the food lost in France at €16 billion for 10 million tonnes, so €1.6 per kg over the whole chain, farms included ([French statistics office for the environment](https://www.statistiques.developpement-durable.gouv.fr/edition-numerique/economie-circulaire/9-gaspillage-alimentaire)).

## Getting started

Requirements: Node.js 22.12 or later.

```bash
npm install
npm run dev
```

| Service  | URL |
|----------|-----|
| Frontend | http://localhost:5173 |
| Backend  | http://localhost:3001/api/health |

Other commands: `npm test` runs the frontend and backend tests, `npm run build` builds the frontend.

### Gemini key

1. Create a key on [Google AI Studio](https://aistudio.google.com/apikey).
2. Copy `backend/.env.example` to `backend/.env`.
3. Set `GEMINI_API_KEY` in `backend/.env`, then restart `npm run dev`.

`/api/health` then answers `"geminiConfigured": true`, which means a key is set, not that Google has accepted it. Without a key, the game works with TheMealDB alone. To try another Gemini 3 model, set `GEMINI_MODEL` in the same file.

`backend/.env` is ignored by git. Never put the key in `frontend/`: everything there is sent to the browser.

## Project structure

```
frontend/      React app (Vite)
  src/art/         Vector illustrations: pot, ingredients, fridge, basket, dish
  src/components/  Shared buttons, cards, logo and badge
  src/pages/       One file per screen
  src/state/       The kitchen and the impact, saved in the browser, and the recipe search
  src/lib/         Logic without UI
backend/       Express API
  src/recipes/     TheMealDB and Gemini clients, ranking, steps and times
shared/        Foods, weights and measures, used by both
docs/design/   Reference mockup and the source of its vector illustrations
```

## Roadmap

One branch and one pull request per step.

- [x] `chore/project-setup`: structure, palette, fonts, README
- [x] `feat/illustrations`: pot, ingredients, fridge and dish as React components, shared buttons and cards
- [x] `feat/home`: Home screen and navigation between screens
- [x] `feat/fridge`: ingredients with quantity and use-by date, urgent food highlighted, search, basket
- [x] `feat/pot`: drag and drop into the pot, with a keyboard and tap alternative
- [x] `feat/mealdb-recipes`: real recipes ranked by use-by date, "Smells like" preview, Dish screen with steps and waste saved
- [x] `feat/gemini-recipes`: detailed AI recipe for the exact pot, with TheMealDB as a fallback
- [x] `feat/zero-shopping`: zero shopping switch, with a check on quantities and AI recipes
- [x] `feat/dish-art`: a drawing for the 20 foods and seven kinds of dishes
- [ ] `feat/dish`: animated reveal, replay, saved recipes
- [ ] `feat/cooking-mode`: step-by-step mode with timers
- [x] `feat/impact`: food, money and CO2 totals, levels and badges
- [ ] `ci/github-actions`: tests and build on every pull request
