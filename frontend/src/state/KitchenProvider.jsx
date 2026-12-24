import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { toDay } from '../lib/dates.js';
import { kitchenReducer, parseKitchen, sampleKitchen, viewKitchen } from '../lib/kitchen.js';

const STORAGE_KEY = 'leftover-ai:kitchen';
const NO_SHOPPING_KEY = 'leftover-ai:no-shopping';
const KitchenContext = createContext(null);

// Storage can be missing or blocked: the game then works without saving.
function load(today) {
  try {
    return parseKitchen(localStorage.getItem(STORAGE_KEY)) ?? sampleKitchen(today);
  } catch {
    return sampleKitchen(today);
  }
}

function save(kitchen) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(kitchen));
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
  const [kitchen, dispatch] = useReducer(kitchenReducer, today, load);
  useEffect(() => save(kitchen), [kitchen]);
  const [noShopping, setNoShopping] = useState(loadNoShopping);
  useEffect(() => saveNoShopping(noShopping), [noShopping]);
  const value = useMemo(
    () => ({ ...viewKitchen(kitchen, today), today, dispatch, noShopping, setNoShopping }),
    [kitchen, today, noShopping],
  );
  return <KitchenContext value={value}>{children}</KitchenContext>;
}

export const useKitchen = () => useContext(KitchenContext);
