import { animate, motion, useMotionValue } from 'framer-motion';
import { useRef } from 'react';
import { CheckIcon } from '../../art/icons.jsx';
import Ingredient from '../../art/Ingredient.jsx';
import { foodName } from '../../../../shared/catalog.js';

const BACK = { type: 'spring', stiffness: 420, damping: 30 };

// One food in the tray. Drag it to the pot, or press it: click, tap, Enter and Space all work.
export default function TrayItem({ food, inPot, held, disabled, onHold, onMove, onDrop, onPress }) {
  const slot = useRef(null);
  const dragged = useRef(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const name = foodName(food);

  function drop(event) {
    if (onDrop(event)) {
      // It is in the pot now: the card is back in the tray at once.
      x.jump(0);
      y.jump(0);
    } else {
      animate(x, 0, BACK);
      animate(y, 0, BACK);
    }
    // The browser sends a click right after the drag. Ignore that one only.
    setTimeout(() => {
      dragged.current = false;
    });
  }

  return (
    <li className={held ? 'tray-item tray-item-held' : 'tray-item'}>
      <div ref={slot} className="tray-slot">
        <motion.button
          type="button"
          className="tray-card"
          style={{ x, y }}
          drag={!inPot && !disabled}
          dragMomentum={false}
          whileDrag={{ scale: 1.6, rotate: -14 }}
          whileTap={{ scale: 0.94 }}
          onDragStart={() => {
            dragged.current = true;
            onHold(slot.current);
          }}
          onDrag={onMove}
          onDragEnd={drop}
          onClick={() => !dragged.current && onPress()}
          disabled={disabled}
          aria-pressed={inPot}
          aria-label={`${name} in the pot`}
        >
          <Ingredient id={food.kind} size={74} />
          {inPot && (
            <span className="tray-check">
              <CheckIcon size={17} />
            </span>
          )}
        </motion.button>
      </div>
      <span className="tray-name" aria-hidden="true">
        {name}
      </span>
    </li>
  );
}
