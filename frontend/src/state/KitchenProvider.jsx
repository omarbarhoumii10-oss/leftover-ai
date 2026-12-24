import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { toDay } from '../lib/dates.js';
import { gameReducer, parseGame, writeGame } from '../lib/game.js';
import { viewKitchen } from '../lib/kitchen.js';

const STORAGE_KEY = 'leftover-ai:kitchen';
const NO_SHOPPING_KEY = 'leftover-ai:no-shopping';
const KitchenContext = createContext(null);

// Storage can be missing or blocked: the game then works without saving.
function load(today) {
  let text = null;
  try {
    text = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Starts with a new game.
  }
  return parseGame(text, today);
}

function save(game) {
  try {
    localStorage.setItem(STORAGE_KEY, writeGame(game));
  } catch {
    // Nothing to do, see load().
  }
}

function loadNoShopping() {
  try {
    return localStorage.getItem(NO_SHOPPING_KEY) === 'on';
  } catch {
    return false;
  }
}

function saveNoShopping(on) {
  try {
    localStorage.setItem(NO_SHOPPING_KEY, on ? 'on' : 'off');
  } catch {
    // Nothing to do, see load().
  }
}

// Follows the date when the tab is opened again the next day.
function useToday() {
  const [today, setToday] = useState(() => toDay());
  useEffect(() => {
    const refresh = () => setToday(toDay());
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, []);
  return today;
}

export function KitchenProvider({ children }) {
  const today = useToday();
  const [game, send] = useReducer(gameReducer, today, load);
  const dispatch = useCallback((action) => send({ ...action, today }), [today]);
  useEffect(() => save(game), [game]);
  useEffect(() => dispatch({ type: 'day' }), [dispatch]);

  // Follows the other tabs of the game: an old fridge here could cook the same food again.
  useEffect(() => {
    const follow = ({ key, newValue }) => {
      if (key === STORAGE_KEY && newValue) dispatch({ type: 'load', text: newValue });
    };
    window.addEventListener('storage', follow);
    return () => window.removeEventListener('storage', follow);
  }, [dispatch]);

  const [noShopping, setNoShopping] = useState(loadNoShopping);
  useEffect(() => saveNoShopping(noShopping), [noShopping]);
  const value = useMemo(
    () => ({
      ...viewKitchen(game.kitchen, today),
      impact: game.impact,
      last: game.last,
      today,
      dispatch,
      noShopping,
      setNoShopping,
    }),
    [game, today, dispatch, noShopping],
  );
  return <KitchenContext value={value}>{children}</KitchenContext>;
}

export const useKitchen = () => useContext(KitchenContext);
