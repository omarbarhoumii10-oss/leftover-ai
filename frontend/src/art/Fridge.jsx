import { Steam } from './effects.jsx';
import { IngredientArt } from './ingredientArt.jsx';
import { PotArt } from './Pot.jsx';
import { Svg } from './Svg.jsx';

const SHELF = '#B5DDD5';

const FOOD = [
  ['eggs', 222, 96, 1],
  ['cheese', 324, 92, 1.04],
  ['mushroom', 436, 104, 0.92],
  ['rice', 220, 240, 1.14],
  ['onion', 340, 266, 0.88],
  ['tomato', 432, 262, 0.94],
  ['chicken', 222, 408, 1.06, -8],
  ['pasta', 328, 410, 1.02],
  ['tomato', 440, 434, 0.76],
  ['spinach', 226, 530, 1.1],
  ['spinach', 290, 544, 1],
  ['carrot', 382, 536, 1],
  ['carrot', 432, 540, 0.96, -24],
];

const IN_POT = [
  { id: 'mushroom', x: 250, y: 42, scale: 1.25, rotate: 6 },
  { id: 'spinach', x: 92, y: 60, scale: 1.25, rotate: -14 },
  { id: 'carrot', x: 180, y: 58, scale: 1.3, rotate: 8 },
  { id: 'onion', x: 345, y: 66, scale: 1.2, rotate: 10 },
];

function Jar({ x, y, color, lid }) {
  return (
    <>
      <rect x={x} y={y} width="44" height="60" rx="10" fill={color} />
      <rect x={x + 4} y={y - 12} width="36" height="14" rx="5" fill={lid} />
      <rect x={x + 7} y={y + 18} width="30" height="24" rx="4" fill="#FFF8EC" />
    </>
  );
}

function Door() {
  return (
    <>
      <path d="M556 40 L748 6 Q776 4 776 32 V752 Q776 780 748 776 L556 738Z" fill="#4F9C90" />
      <path d="M556 40 L728 10 Q752 8 752 34 V748 Q752 772 728 770 L556 738Z" fill="#8CCDC2" />
      <path d="M574 66 L716 44 Q732 42 732 60 V726 Q732 742 716 740 L574 716Z" fill="#F2FBF8" />
      <Jar x={594} y={166} color="#E8482F" lid="#3A2230" />
      <Jar x={650} y={160} color="#FFC02E" lid="#B92F1B" />
      <path d="M574 200 L732 194 V244 L574 244Z" fill={SHELF} />
      <path d="M598 372 V338 Q606 330 606 312 H624 Q624 330 632 338 V420 H598Z" fill="#7DBB55" />
      <rect x="603" y="300" width="24" height="14" rx="4" fill="#27803F" />
      <path d="M650 348 L668 322 H704 L716 348 V430 H650Z" fill="#D5E9F3" />
      <path d="M650 372 H716 V404 H650Z" fill="#6FB3D2" />
      <path d="M574 400 L732 400 V452 L574 446Z" fill={SHELF} />
      <Jar x={604} y={560} color="#B9548A" lid="#3A2230" />
      <Jar x={662} y={562} color="#49A552" lid="#FFCF5C" />
      <path d="M574 596 L732 602 V656 L574 644Z" fill={SHELF} />
    </>
  );
}

// Home illustration: the open fridge with the pot beside it.
export default function Fridge({ title, width = 800, ...props }) {
  return (
    <Svg title={title} viewBox="0 0 800 800" width={width} height={width} {...props}>
      <ellipse cx="420" cy="764" rx="370" ry="26" fill="#E5C48D" />
      <rect x="210" y="742" width="44" height="24" rx="8" fill="#3F7F78" />
      <rect x="480" y="742" width="44" height="24" rx="8" fill="#3F7F78" />
      <rect x="180" y="20" width="380" height="732" rx="44" fill="#6DB8AC" />
      <rect x="206" y="46" width="328" height="680" rx="26" fill="#F2FBF8" />
      <rect x="206" y="46" width="328" height="60" rx="26" fill="#FFFFFF" />
      <rect x="320" y="58" width="100" height="12" rx="6" fill="#FFE9A8" />
      {FOOD.map(([id, x, y, scale, rotate]) => (
        <IngredientArt key={`${x}-${y}`} id={id} x={x} y={y} scale={scale} rotate={rotate} />
      ))}
      {[186, 344, 500].map((y) => (
        <rect key={y} x="206" y={y} width="328" height="12" fill={SHELF} />
      ))}
      {[222, 376].map((x) => (
        <g key={x}>
          <rect x={x} y="600" width="146" height="112" rx="18" fill="#C4E8DF" />
          <rect x={x + 46} y="622" width="54" height="12" rx="6" fill="#6DB8AC" />
        </g>
      ))}
      <Door />
      <g transform="translate(48 512) scale(.62)">
        <Steam x={70} y={40} height={120} color="#F3DDB4" />
        <Steam x={160} y={10} height={130} delay={0.6} color="#F3DDB4" />
        <PotArt placed={IN_POT} />
      </g>
    </Svg>
  );
}
