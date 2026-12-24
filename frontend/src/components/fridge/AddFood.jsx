import { useId, useRef, useState } from 'react';
import { MinusIcon, PlusIcon, SearchIcon } from '../../art/icons.jsx';
import Ingredient from '../../art/Ingredient.jsx';
import { CATALOG, foodName, MAX_AMOUNT, MIN_AMOUNT, parseFood, quantityLabel } from '../../../../shared/catalog.js';
import { addDays, isDay } from '../../lib/dates.js';
import Button from '../Button.jsx';
import './AddFood.css';

const QUICK_DATES = [
  ['Today', 0],
  ['Tomorrow', 1],
  ['3 days', 3],
  ['1 week', 7],
];

const more = (amount) => Math.min(MAX_AMOUNT, amount < 1 ? 1 : amount + 1);
const less = (amount) => (amount <= 1 ? MIN_AMOUNT : amount - 1);

// Search bar, then a small form to confirm the quantity and the use-by date.
export default function AddFood({ today, onAdd }) {
  const [text, setText] = useState('');
  const [draft, setDraft] = useState(null);
  const [message, setMessage] = useState('');
  const input = useRef(null);
  const listId = useId();
  const dateId = useId();

  function read(event) {
    event.preventDefault();
    const food = parseFood(text);
    if (!food) {
      setDraft(null);
      setMessage('Type the name of a food first.');
      input.current.focus();
      return;
    }
    const { days, ...rest } = food;
    setMessage('');
    setDraft({ ...rest, useBy: addDays(today, days) });
  }

  function close() {
    setDraft(null);
    input.current.focus();
  }

  function add(event) {
    event.preventDefault();
    onAdd(draft);
    setMessage(`${foodName(draft)} added to your basket.`);
    setText('');
    close();
  }

  const valid = draft && isDay(draft.useBy) && draft.useBy >= today;

  return (
    <div className="add-food" onKeyDown={(event) => event.key === 'Escape' && draft && close()}>
      <form className="add-food-search" onSubmit={read}>
        <SearchIcon />
        <input
          ref={input}
          type="text"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setDraft(null);
            setMessage('');
          }}
          list={listId}
          maxLength={80}
          autoComplete="off"
          aria-label="Add another ingredient"
          placeholder="Add something else, like half a lemon"
        />
        <datalist id={listId}>
          {CATALOG.map((item) => (
            <option key={item.kind} value={item.many ?? item.one} />
          ))}
        </datalist>
        <button type="submit" className="add-food-open" aria-label="Choose quantity and date">
          <PlusIcon />
        </button>
      </form>

      <p className="add-food-message" role="status">
        {message}
      </p>

      {draft && (
        <form className="add-food-details" onSubmit={add} aria-label={`Add ${foodName(draft)}`}>
          <div className="add-food-summary">
            <Ingredient id={draft.kind} size={64} />
            <strong>{foodName(draft)}</strong>
            <div className="add-food-amount" role="group" aria-label="Quantity">
              <button
                type="button"
                aria-label="Less"
                disabled={draft.amount <= MIN_AMOUNT}
                onClick={() => setDraft({ ...draft, amount: less(draft.amount) })}
              >
                <MinusIcon size={20} />
              </button>
              <output>{quantityLabel(draft)}</output>
              <button
                type="button"
                aria-label="More"
                disabled={draft.amount >= MAX_AMOUNT}
                onClick={() => setDraft({ ...draft, amount: more(draft.amount) })}
              >
                <PlusIcon size={20} />
              </button>
            </div>
          </div>

          <div className="add-food-date">
            <label htmlFor={dateId}>Use by</label>
            <input
              id={dateId}
              type="date"
              required
              min={today}
              value={draft.useBy}
              onChange={(event) => setDraft({ ...draft, useBy: event.target.value })}
            />
          </div>
          <div className="add-food-quick" role="group" aria-label="Quick dates">
            {QUICK_DATES.map(([label, days]) => {
              const useBy = addDays(today, days);
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={draft.useBy === useBy}
                  onClick={() => setDraft({ ...draft, useBy })}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <Button type="submit" disabled={!valid} autoFocus>
            Add to my basket
          </Button>
        </form>
      )}
    </div>
  );
}
