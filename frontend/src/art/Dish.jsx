import { seededRandom } from '../lib/random.js';
import { Curd, Piece } from './foodPieces.jsx';
import { PastaBow } from './ingredientArt.jsx';
import { Stroke, Svg } from './Svg.jsx';

const range = (n) => Array.from({ length: n }, (_, i) => i);

function scatter(seed, count, radius) {
  const random = seededRandom(seed);
  return range(count).map(() => {
    const angle = random() * 6.28;
    const r = Math.sqrt(random()) * radius;
    return {
      x: Math.round(200 + Math.cos(angle) * r),
      y: Math.round(200 + Math.sin(angle) * r),
      rotate: Math.round(random() * 180),
    };
  });
}

// Small dishes use fewer, bigger grains so they stay readable.
const GRAINS = scatter(7, 170, 122);
const FEW_GRAINS = GRAINS.slice(0, 34);
const CURDS = scatter(23, 44, 104);

// Places for the pieces, spread like the seeds of a sunflower: even, but not in rows.
const disc = (count, radius) =>
  range(count).map((i) => {
    const angle = i * 2.4 + 0.6;
    const r = radius * Math.sqrt((i + 0.5) / count);
    return { x: 200 + Math.cos(angle) * r, y: 200 + Math.sin(angle) * r, rotate: i * 77 };
  });

// Places around the plate, when the middle is taken by fried eggs. Pieces lie along the edge.
const ring = (count) =>
  range(count).map((i) => {
    const angle = (i / count) * 6.283 + 0.35;
    const r = i % 2 ? 108 : 92;
    return { x: 200 + Math.cos(angle) * r, y: 200 + Math.sin(angle) * r, rotate: (angle * 180) / Math.PI - 90 };
  });

// As many pieces of each food, in a mixed order that never changes. Each round holds every food once.
function mix(foods, count) {
  const random = seededRandom(count);
  const order = [];
  while (order.length < count) {
    const round = foods.map((id) => [random(), id]).sort(([a], [b]) => a - b);
    order.push(...round.map(([, id]) => id));
  }
  return order.slice(0, count);
}

// Shares the places between the foods, so that each one shows. The middle of the plate comes last, on top.
function Pieces({ foods, places, scale = 1 }) {
  if (foods.length === 0) return null;
  const order = mix(foods, places.length);
  return places.map((place, i) => <Piece key={i} id={order[i]} scale={scale} {...place} />).reverse();
}

const atLeast = (count, foods) => Math.max(count, foods.length);

const BED = 'M200 66 C262 58 326 108 334 176 C344 250 300 326 222 334 C140 344 70 288 66 208 C62 128 124 72 200 66Z';
const BED_TOP = 'M200 82 C254 74 308 118 316 180 C324 244 284 308 218 316 C146 324 88 276 84 208 C80 142 134 88 200 82Z';

// Tomato colours the rice and the pasta.
function Bed({ red }) {
  return (
    <>
      <path d={BED} fill={red ? '#F2A24A' : '#EBCB8D'} />
      <path d={BED_TOP} fill={red ? '#FBBE68' : '#F7E0B0'} />
    </>
  );
}

function RiceBed({ red, detailed }) {
  return (
    <>
      <Bed red={red} />
      {(detailed ? GRAINS : FEW_GRAINS).map(({ x, y, rotate }, i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx={detailed ? 8 : 11}
          ry={detailed ? 3.4 : 5}
          fill={i % 4 ? '#FFF6E0' : red ? '#F08F35' : '#DDB878'}
          transform={`rotate(${rotate} ${x} ${y})`}
        />
      ))}
    </>
  );
}

const BOWS = disc(20, 112);

function PastaBed({ red }) {
  return (
    <>
      <Bed red={red} />
      {BOWS.map(({ x, y, rotate }, i) => (
        <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rotate}) scale(.62) translate(-50 -50)`}>
          <PastaBow />
        </g>
      ))}
    </>
  );
}

const EGG_WHITE =
  'M196 128 C232 118 262 146 268 176 C282 206 262 246 230 252 C204 272 160 262 146 236 C120 218 128 178 148 164 C156 142 174 132 196 128Z';

function FriedEggs() {
  return (
    <>
      <path d={EGG_WHITE} fill="#E9D9BC" transform="translate(4 7)" />
      <path d={EGG_WHITE} fill="#FFFFFF" />
      {[[182, 176], [230, 212]].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y + 3} r="28" fill="#FFB21F" />
          <circle cx={x} cy={y} r="26" fill="#FFC73D" />
          <ellipse cx={x - 9} cy={y - 10} rx="8" ry="5" fill="#FFF0B8" transform={`rotate(-30 ${x - 9} ${y - 10})`} />
        </g>
      ))}
    </>
  );
}

const without = (foods, ...ids) => foods.filter((id) => !ids.includes(id));

// Everything cooked together, on rice or pasta if there is some.
function Skillet({ foods, eggs, detailed }) {
  const has = (id) => foods.includes(id);
  const red = has('tomato');
  const hasBed = has('rice') || has('pasta');
  const fried = has('eggs') && eggs === 'fried';
  // With both, the pasta is mixed into the rice.
  const rest = without(foods, 'eggs', has('rice') ? 'rice' : 'pasta');
  if (has('eggs') && !fried) rest.push(`eggs ${eggs}`);
  const count = hasBed ? 13 : 25;
  return (
    <>
      {has('rice') && <RiceBed red={red} detailed={detailed} />}
      {has('pasta') && !has('rice') && <PastaBed red={red} />}
      <Pieces
        foods={rest}
        places={fried ? ring(atLeast(12, rest)) : disc(atLeast(count, rest), hasBed ? 100 : 118)}
        scale={hasBed || fried ? 0.92 : 1.05}
      />
      {fried && <FriedEggs />}
    </>
  );
}

function Scramble({ foods }) {
  const rest = without(foods, 'eggs');
  return (
    <>
      <circle cx="200" cy="200" r="112" fill="#F0B52E" />
      {CURDS.map(({ x, y, rotate }, i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rotate}) scale(${0.8 + (i % 3) * 0.15})`}>
          <Curd />
        </g>
      ))}
      <Pieces foods={rest} places={disc(atLeast(rest.length < 2 ? 8 : 12, rest), 104)} scale={0.86} />
    </>
  );
}

// Folded in two: the filling shows along the open side.
function Omelette({ foods }) {
  const rest = without(foods, 'eggs');
  const count = atLeast(8, rest);
  const filling = range(count).map((i) => {
    const t = count === 1 ? 0.5 : i / (count - 1);
    return { x: 82 + t * 236, y: 236 + Math.sin(t * Math.PI) * 66, rotate: 50 - t * 100 };
  });
  return (
    <>
      <path d="M58 222 C62 318 134 350 200 350 C266 350 338 318 342 222Z" fill="#E9A92A" />
      <path d="M68 222 C76 308 140 336 200 336 C260 336 324 308 332 222Z" fill="#FFD25C" />
      <Pieces foods={rest} places={filling} scale={0.95} />
      <path d="M56 222 C46 120 126 72 200 72 C274 72 354 120 344 222 C306 250 256 262 200 262 C144 262 94 250 56 222Z" fill="#EDAF30" />
      <path d="M64 214 C58 126 132 82 200 82 C268 82 342 126 336 214 C300 238 252 249 200 249 C148 249 100 238 64 214Z" fill="#FFD968" />
      <Stroke d="M112 146 Q136 114 172 106" color="#FFEDB0" width={11} />
      <Stroke d="M208 134 Q236 136 256 152 M146 194 Q170 208 196 206 M268 194 Q284 188 292 176" color="#E8A932" width={9} />
    </>
  );
}

const SLICES = [{ x: 126, y: 196, rotate: -9 }, { x: 274, y: 204, rotate: 8 }];
const TOPPINGS = [[-26, -36], [27, -32], [0, 4], [-28, 38], [27, 42]];

function Toast({ foods, eggs }) {
  const top = without(foods, 'bread', 'eggs');
  if (foods.includes('eggs')) top.unshift(eggs === 'scrambled' ? 'eggs scrambled' : 'eggs boiled');
  return SLICES.map(({ x, y, rotate }, slice) => (
    <g key={x} transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d="M-58 -46 C-78 -84 -34 -98 0 -96 C34 -98 78 -84 58 -46 V72 Q58 88 42 88 H-42 Q-58 88 -58 72Z" fill="#A9652A" />
      <path d="M-49 -46 C-66 -78 -30 -89 0 -87 C30 -89 66 -78 49 -46 V68 Q49 79 38 79 H-38 Q-49 79 -49 68Z" fill="#F0C583" />
      <Stroke d="M-32 -62 h8 M16 -68 h10 M-36 8 h7 M30 6 h7 M-6 66 h10" color="#D9A25A" width={6} />
      {top.length > 0 &&
        // The second slice goes on where the first one stopped, so that many foods all show.
        range(Math.max(TOPPINGS.length, Math.ceil(top.length / 2))).map((i) => {
          const [dx, dy] = TOPPINGS[i % TOPPINGS.length];
          const shift = Math.floor(i / TOPPINGS.length) * 14;
          return (
            <Piece
              key={i}
              id={top[(i + slice * Math.max(TOPPINGS.length, Math.ceil(top.length / 2))) % top.length]}
              x={dx + shift}
              y={dy - shift}
              rotate={i * 63 + slice * 40}
              scale={0.9}
            />
          );
        })}
    </g>
  ));
}

const BROTHS = [
  ['tomato', '#D9532B', '#EE7443'],
  ['carrot', '#E08324', '#F7A447'],
  ['broccoli', '#6E9E45', '#93BF63'],
  ['spinach', '#6E9E45', '#93BF63'],
  ['courgette', '#8AAE55', '#B0CE7C'],
  ['mushroom', '#B98F62', '#D8B48A'],
];

function Soup({ foods, eggs }) {
  const [, edge, broth] = BROTHS.find(([id]) => foods.includes(id)) ?? ['', '#D9A03C', '#F2C666'];
  const floating = without(foods, 'eggs');
  if (foods.includes('eggs')) floating.push(eggs === 'scrambled' ? 'eggs scrambled' : 'eggs boiled');
  return (
    <>
      <circle cx="200" cy="200" r="172" fill="#3F8F9B" />
      <circle cx="200" cy="200" r="156" fill="#2F7480" />
      <circle cx="200" cy="204" r="146" fill={edge} />
      <circle cx="200" cy="208" r="138" fill={broth} />
      <Stroke d="M92 168 Q112 116 162 96" color="#FFFFFF" width={8} opacity=".45" />
      <Pieces foods={floating} places={disc(atLeast(12, floating), 104)} scale={0.92} />
    </>
  );
}

function Salad({ foods, eggs }) {
  const tossed = without(foods, 'eggs');
  if (foods.includes('eggs')) tossed.push(eggs === 'scrambled' ? 'eggs scrambled' : 'eggs boiled');
  return (
    <>
      <circle cx="200" cy="200" r="176" fill="#FF9B3D" />
      <circle cx="200" cy="200" r="160" fill="#E06E12" />
      <circle cx="200" cy="205" r="152" fill="#F6E3C0" />
      <Pieces foods={tossed} places={disc(atLeast(30, tossed), 126)} scale={1.08} />
    </>
  );
}

// Each way to serve a dish, and the food it cannot do without.
const LOOKS = {
  skillet: { Plate: Skillet },
  pasta: { Plate: Skillet, needs: 'pasta' },
  scramble: { Plate: Scramble, needs: 'eggs' },
  omelette: { Plate: Omelette, needs: 'eggs' },
  toast: { Plate: Toast, needs: 'bread' },
  soup: { Plate: Soup },
  salad: { Plate: Salad },
};

export const DISH_LOOKS = Object.keys(LOOKS);

// A plate seen from above. It only shows the ingredients it is given: no parsley the player does not have.
// Passing one more ingredient at a time shows the dish building up.
export default function Dish({ ingredients = [], look = 'skillet', eggs = 'fried', size = 484, title, ...props }) {
  const foods = [...new Set(ingredients)];
  const asked = Object.hasOwn(LOOKS, look) ? LOOKS[look] : LOOKS.skillet;
  const { Plate } = asked.needs && !foods.includes(asked.needs) ? LOOKS.skillet : asked;
  return (
    <Svg title={title} viewBox="0 0 400 400" width={size} height={size} {...props}>
      <circle cx="200" cy="200" r="194" fill="#FFFDF8" />
      <circle cx="200" cy="200" r="194" fill="none" stroke="#F0DDBB" strokeWidth="6" />
      <circle cx="200" cy="200" r="150" fill="#F8EAD0" />
      {foods.length > 0 && <Plate foods={foods} eggs={eggs} detailed={size > 160} />}
    </Svg>
  );
}
