# LeftoverAI

Turn your leftovers into dinner. Waste nothing.

LeftoverAI is a small cooking game against food waste. You pick what is left in your fridge, drag it into a smiling pot, and get a recipe that uses it up.

![LeftoverAI mockup](docs/design/leftoverai-mockup.png)

> Status: the Home, Fridge and Pot screens are ready. Dish is a placeholder, and "Smells like" shows a made-up name until recipes arrive. The game is built branch by branch, see the [roadmap](#roadmap).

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

A recipe that uses everything scores 100%. On a tie, the recipe with fewer missing ingredients wins. Food past its date is flagged and left out of the suggestions.

### 2. See your impact, earn badges

A running total of food saved (g), money saved (€) and CO2 avoided, with levels and badges such as "Anti-waste chef" or "7 days without waste". It is stored in the browser with `localStorage`: no account, but clearing the browser data resets it.

- The impact counts once per cooked dish, when the player finishes it. Replaying the animation adds nothing.
- "7 days without waste" means 7 days in a row with no ingredient past its date in the fridge.

### 3. Zero shopping mode

A switch that only shows recipes you can cook right now with the chosen ingredients. These basics are assumed to be in the kitchen: water, salt, pepper, oil, garlic, butter, flour and sugar. Anything else missing hides the recipe.

TheMealDB alone cannot feed this mode: in a check of 790 of its recipes, only one (Shakshouka) could be cooked with just the ten ingredients of the mockup and those basics. Most zero shopping recipes will come from Gemini. The backend checks the ingredient list of each AI recipe and rejects it if it needs something else.

## How it plays

1. **Home**: open the fridge.
2. **Fridge**: pick ingredients. Each one shows its quantity and how soon it must be eaten, the urgent ones first.
3. **Pot**: drag them into the pot and watch the "Smells like" preview change. Switch on zero shopping if you like, then press "Cook it!".
4. **Dish**: the recipe is revealed with its steps and the food saved. Cook it step by step to grow your impact, save it, or replay the reveal.

## Planned architecture

```
┌────────────────────────┐   /api   ┌─────────────────────┐  1. search   ┌───────────┐
│ React + Vite           │ ───────► │ Node + Express      │ ───────────► │ TheMealDB │
│ Framer Motion          │ ◄─────── │ holds the Gemini key│              └───────────┘
└────────────────────────┘          │                     │  2. fallback ┌───────────┐
                                    │                     │ ───────────► │ Gemini    │
                                    └─────────────────────┘              └───────────┘
```

The backend asks TheMealDB first. Its free tier searches one ingredient at a time, so the backend sends one request per ingredient merges the results, then ranks them by priority. If no recipe matches well enough, Gemini writes one. The browser never sees the API key.

## How the impact is estimated

### Food saved

```
waste saved = sum of (quantity used × average weight of one unit)
```

Only ingredients that the final recipe uses are counted. An ingredient that was in the pot but is not in the recipe saves nothing.

| Ingredient  | Unit       | Average weight |
|-------------|------------|----------------|
| Tomato      | 1 piece    | 120 g |
| Egg         | 1 piece    | 60 g  |
| Cooked rice | 1 bowl     | 250 g |
| Onion       | 1 piece    | 110 g |
| Spinach     | 1 handful  | 60 g  |
| Cheese      | half block | 100 g |
| Chicken     | 1 drumstick| 110 g |
| Pasta       | half bag   | 250 g |
| Carrot      | 1 piece    | 70 g  |
| Mushroom    | 1 piece    | 18 g  |
| Anything else | 1 portion | 100 g |

Example: 2 tomatoes, 2 eggs, 1 bowl of rice, 1 onion and 1 handful of spinach give 240 + 120 + 250 + 110 + 60 = **780 g**.

These are rounded estimates, not measurements.

### Money and CO2

```
money saved = sum of (weight used × average price per kg)
CO2 avoided = sum of (weight used × average footprint per kg)
```

Both use one value per ingredient, because a kilo of cheese costs and emits far more than a kilo of carrots. The values and their sources will be added here with `feat/impact`.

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

`/api/health` then answers `"geminiConfigured": true`, which means a key is set, not that Google has accepted it. `backend/.env` is ignored by git. Never put the key in `frontend/`: everything there is sent to the browser.

## Project structure

```
frontend/      React app (Vite)
  src/art/         Vector illustrations: pot, ingredients, fridge, basket, dish
  src/components/  Shared buttons, cards, logo and badge
  src/pages/       One file per screen
  src/state/       The kitchen: foods and basket, saved in the browser
  src/lib/         Logic without UI
backend/       Express API
docs/design/   Reference mockup and the source of its vector illustrations
```

## Roadmap

One branch and one pull request per step.

- [x] `chore/project-setup`: structure, palette, fonts, README
- [x] `feat/illustrations`: pot, ingredients, fridge and dish as React components, shared buttons and cards
- [x] `feat/home`: Home screen and navigation between screens
- [x] `feat/fridge`: ingredients with quantity and use-by date, urgent food highlighted, search, basket
- [x] `feat/pot`: drag and drop into the pot, with a keyboard and tap alternative
- [ ] `feat/mealdb-recipes`: recipe search ranked by use-by date, "Smells like" preview
- [ ] `feat/gemini-recipes`: AI recipe when nothing matches
- [ ] `feat/zero-shopping`: zero shopping switch, with a check on AI recipes
- [ ] `feat/dish`: animated reveal, timed steps, waste saved, replay, saved recipes
- [ ] `feat/cooking-mode`: step-by-step mode with timers
- [ ] `feat/impact`: food, money and CO2 totals, levels and badges
- [ ] `ci/github-actions`: tests and build on every pull request
