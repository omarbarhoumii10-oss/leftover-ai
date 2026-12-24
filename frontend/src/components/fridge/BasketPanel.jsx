import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import Basket from '../../art/Basket.jsx';
import { CloseIcon } from '../../art/icons.jsx';
import Ingredient from '../../art/Ingredient.jsx';
import { foodName } from '../../../../shared/catalog.js';
import Button from '../Button.jsx';
import './BasketPanel.css';

export default function BasketPanel({ foods, onRemove, urgentCount, onPickUrgent }) {
  const empty = foods.length === 0;
  return (
    <MotionConfig reducedMotion="user">
      <aside className="basket-panel" aria-label="Basket">
        {/* The basket hops each time something goes in or out. */}
        <motion.div
          key={foods.length}
          className="basket-panel-art"
          initial={{ y: -10 }}
          animate={{ y: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 12 }}
        >
          <Basket ingredients={foods.map((f) => f.kind)} />
        </motion.div>
        <h2 aria-live="polite">{empty ? 'Your basket is empty' : `${foods.length} in your basket`}</h2>
        {empty ? (
          <div className="basket-panel-empty">
            <p>Tap the food you want to use up.</p>
            {urgentCount > 0 && (
              <Button variant="quiet" onClick={onPickUrgent}>
                Take the {urgentCount === 1 ? 'urgent one' : `${urgentCount} urgent ones`}
              </Button>
            )}
          </div>
        ) : (
          <ul className="basket-panel-foods">
            <AnimatePresence mode="popLayout" initial={false}>
              {foods.map((food) => (
                <motion.li
                  key={food.id}
                  layout
                  initial={{ scale: 0.4 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 26 }}
                >
                  <button type="button" onClick={() => onRemove(food.id)} aria-label={`Put ${foodName(food)} back`}>
                    <Ingredient id={food.kind} size={30} />
                    <span>{foodName(food)}</span>
                    <CloseIcon />
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
        {empty ? (
          <Button className="basket-panel-go" disabled>
            Take it to the pot
          </Button>
        ) : (
          <Button className="basket-panel-go" to="/pot">
            Take it to the pot
          </Button>
        )}
      </aside>
    </MotionConfig>
  );
}
