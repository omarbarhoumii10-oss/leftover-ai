import { AnimatePresence, motion } from 'framer-motion';
import { useId } from 'react';
import { Steam } from './effects.jsx';
import { IngredientArt } from './ingredientArt.jsx';
import { Stroke, Svg } from './Svg.jsx';

const INK = '#3A2230';

// Places in the pot, in the order they fill up. `depth` 0 is the back.
const PLACES = [
  { x: 160, y: 34, scale: 1.45, rotate: 0, depth: 2 },
  { x: 236, y: 82, scale: 1.05, rotate: -6, depth: 6 },
  { x: 290, y: 50, scale: 1.25, rotate: 8, depth: 3 },
  { x: 74, y: 28, scale: 1.35, rotate: -14, depth: 0 },
  { x: 360, y: 52, scale: 1.1, rotate: 24, depth: 1 },
  { x: 130, y: 80, scale: 1, rotate: 10, depth: 4 },
  { x: 328, y: 82, scale: 0.95, rotate: -8, depth: 5 },
];

export const POT_PLACES = PLACES.length;

// Turns a list of ingredient ids into placed drawings. A full pot shows the latest ones.
export function fillPot(ids) {
  return ids
    .slice(-PLACES.length)
    .map((id, i, shown) => ({
      id,
      // Two foods of the same kind still need their own key.
      key: `${id}-${shown.slice(0, i).filter((other) => other === id).length}`,
      ...PLACES[i],
    }))
    .sort((a, b) => a.depth - b.depth);
}

function Eyes({ mood }) {
  if (mood === 'delighted') {
    return <Stroke d="M206 280 q18 -24 36 0 M318 280 q18 -24 36 0" color={INK} width={9} />;
  }
  return (
    <>
      <ellipse cx="224" cy="270" rx="13" ry="18" fill={INK} />
      <ellipse cx="336" cy="270" rx="13" ry="18" fill={INK} />
      <ellipse cx="229" cy="263" rx="4.5" ry="6" fill="#FFFFFF" />
      <ellipse cx="341" cy="263" rx="4.5" ry="6" fill="#FFFFFF" />
    </>
  );
}

// Drops new food in from above and slides the rest to its new place.
function FallingFood({ placed }) {
  return (
    <AnimatePresence initial={false}>
      {placed.map(({ key, id, x, y, scale, rotate }) => (
        <motion.g
          key={key}
          initial={{ x, y: y - 170 }}
          animate={{ x, y }}
          exit={{ y: y - 90, opacity: 0, transition: { duration: 0.18 } }}
          transition={{ type: 'spring', stiffness: 260, damping: 17 }}
        >
          <IngredientArt id={id} scale={scale} rotate={rotate} />
        </motion.g>
      ))}
    </AnimatePresence>
  );
}

// The pot alone, for use inside another <svg>. `placed` items carry id, x, y, scale and rotate.
export function PotArt({ placed = [], mood = 'smile', animated = false }) {
  const clip = useId();
  return (
    <>
      <clipPath id={clip}>
        <rect x="0" y="-200" width="560" height="350" />
        <ellipse cx="280" cy="150" rx="190" ry="34" />
      </clipPath>
      <Stroke d="M76 214 C22 208 22 270 82 268 M484 214 C538 208 538 270 478 268" color="#B92F1B" width={24} />
      <ellipse cx="280" cy="150" rx="212" ry="46" fill="#FF7A5E" />
      <ellipse cx="280" cy="150" rx="190" ry="34" fill="#7A2216" />
      <g clipPath={`url(#${clip})`}>
        {animated ? (
          <FallingFood placed={placed} />
        ) : (
          placed.map(({ id, x, y, scale, rotate }) => (
            <IngredientArt key={`${id}-${x}-${y}`} id={id} x={x} y={y} scale={scale} rotate={rotate} />
          ))
        )}
      </g>
      <path d="M68 150 A212 46 0 0 0 492 150 L478 344 Q470 412 392 412 H168 Q90 412 82 344Z" fill="#E8482F" />
      <path d="M492 150 L478 344 Q470 412 392 412 H240 C380 404 426 330 432 182 C468 174 492 162 492 150Z" fill="#C93620" />
      <Stroke d="M68 152 A212 46 0 0 0 492 152" color="#FF7A5E" width={14} />
      <Stroke d="M112 224 L118 320" color="#FF9C85" width={12} />
      <Eyes mood={mood} />
      <ellipse cx="186" cy="308" rx="20" ry="12" fill="#FF8F75" />
      <ellipse cx="374" cy="308" rx="20" ry="12" fill="#FF8F75" />
      <path d="M252 298 Q280 306 308 298 Q306 334 280 334 Q254 334 252 298Z" fill={INK} />
      <path d="M264 324 Q280 314 296 324 Q290 334 280 334 Q270 334 264 324Z" fill="#FF7A5E" />
    </>
  );
}

// The mascot. `ingredients` is the list of ids already dropped in.
export default function Pot({ ingredients = [], mood, steaming = false, title, width = 560, ...props }) {
  return (
    <Svg title={title} viewBox="0 -120 560 550" width={width} height={(width * 550) / 560} {...props}>
      {steaming && (
        <>
          <Steam x={170} y={16} height={120} />
          <Steam x={260} y={-6} height={100} delay={0.6} />
          <Steam x={345} y={16} height={120} delay={1.1} />
        </>
      )}
      <PotArt placed={fillPot(ingredients)} mood={mood} />
    </Svg>
  );
}
