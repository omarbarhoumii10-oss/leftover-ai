# LeftoverAI

Turn your leftovers into dinner. Waste nothing.

LeftoverAI is a small cooking game against food waste. You pick what is left in your fridge, drag it into a smiling pot, and get a recipe that uses it up.

![LeftoverAI mockup](docs/design/leftoverai-mockup.png)

> Status: project setup. The page only shows the palette and fonts for now. The game is built branch by branch, see the [roadmap](#roadmap).

## How it plays

1. **Home**: open the fridge.
2. **Fridge**: pick ingredients. Each one shows its quantity and how soon it must be eaten.
3. **Pot**: drag them into the pot and watch the "Smells like" preview change. Press "Cook it!".
4. **Dish**: the recipe is revealed with its steps and the weight of food saved. Cook it step by step, or save it.

## Planned architecture

```
┌────────────────────────┐   /api   ┌─────────────────────┐  1. search   ┌───────────┐
│ React + Vite           │ ───────► │ Node + Express      │ ───────────► │ TheMealDB │
│ Framer Motion          │ ◄─────── │ holds the Gemini key│              └───────────┘
└────────────────────────┘          │                     │  2. fallback ┌───────────┐
                                    │                     │ ───────────► │ Gemini    │
                                    └─────────────────────┘              └───────────┘
```

The backend asks TheMealDB first. Its free tier searches one ingredient at a time, so the backend sends one request per ingredient and ranks the recipes that come back most often. If no recipe matches well enough, Gemini writes one. The browser never sees the API key.

## How "waste saved" is estimated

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

Other commands: `npm test` runs the backend tests, `npm run build` builds the frontend.

### Gemini key

1. Create a key on [Google AI Studio](https://aistudio.google.com/apikey).
2. Copy `backend/.env.example` to `backend/.env`.
3. Set `GEMINI_API_KEY` in `backend/.env`, then restart `npm run dev`.

`/api/health` then answers `"geminiConfigured": true`, which means a key is set, not that Google has accepted it. `backend/.env` is ignored by git. Never put the key in `frontend/`: everything there is sent to the browser.

## Project structure

```
frontend/      React app (Vite)
backend/       Express API
docs/design/   Reference mockup and the source of its vector illustrations
```

## Roadmap

- [x] `chore/project-setup`: structure, palette, fonts, README
- [ ] `feat/illustrations`: pot, ingredients, fridge and dish as React components, shared buttons and cards
- [ ] `feat/home`: Home screen and navigation between screens
- [ ] `feat/fridge`: ingredient grid, search, basket
- [ ] `feat/pot`: drag and drop into the pot, with a keyboard and tap alternative
- [ ] `feat/mealdb-recipes`: recipe search and ranking, "Smells like" preview
- [ ] `feat/gemini-recipes`: AI recipe when nothing matches
- [ ] `feat/dish`: animated reveal, timed steps, waste saved, replay, saved recipes
- [ ] `feat/cooking-mode`: step-by-step mode with timers
- [ ] `ci/github-actions`: tests and build on every pull request
