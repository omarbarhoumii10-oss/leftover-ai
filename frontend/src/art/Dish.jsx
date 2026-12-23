import { seededRandom } from '../lib/random.js';
import { hasDrawing, PastaBow } from './ingredientArt.jsx';
import { Stroke, Svg } from './Svg.jsx';

const place = ([x, y, rotate = 0, scale = 1]) => `translate(${x} ${y}) rotate(${rotate}) scale(${scale})`;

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
const SHAVINGS = scatter(23, 26, 116);
const HERBS = scatter(91, 22, 118);

const BED = 'M200 66 C262 58 326 108 334 176 C344 250 300 326 222 334 C140 344 70 288 66 208 C62 128 124 72 200 66Z';
const BED_TOP = 'M200 82 C254 74 308 118 316 180 C324 244 284 308 218 316 C146 324 88 276 84 208 C80 142 134 88 200 82Z';

function Rice({ detailed }) {
  return (
    <>
      <path d={BED} fill="#F2A24A" />
      <path d={BED_TOP} fill="#FBBE68" />
      {(detailed ? GRAINS : FEW_GRAINS).map(({ x, y, rotate }, i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx={detailed ? 8 : 11}
          ry={detailed ? 3.4 : 5}
          fill={i % 4 ? '#FFF0CC' : '#F08F35'}
          transform={`rotate(${rotate} ${x} ${y})`}
        />
      ))}
    </>
  );
}

const BOWS = [
  ...range(11).map((i) => [200 + Math.cos(i * 0.571) * 100, 200 + Math.sin(i * 0.571) * 100, i * 67, 0.62]),
  ...range(6).map((i) => [200 + Math.cos(i * 1.047 + 0.4) * 50, 200 + Math.sin(i * 1.047 + 0.4) * 50, i * 50 + 20, 0.62]),
  [200, 200, 15, 0.62],
];

function Pasta({ overRice }) {
  return (
    <>
      {!overRice && <path d={BED} fill="#E9A23C" />}
      {BOWS.map((bow, i) => (
        <g key={i} transform={place(bow)}>
          <g transform="translate(-50 -50)">
            <PastaBow />
          </g>
        </g>
      ))}
    </>
  );
}

function Onion() {
  return (
    <Stroke
      d="M112 150 q22 -30 50 -16 M270 116 q28 12 26 42 M122 268 q8 30 42 30 M250 290 q34 -4 42 -36 M196 96 q18 -8 32 4"
      color="#C9649A"
      width={9}
    />
  );
}

const WEDGES = [[116, 206, 70], [160, 116, 160], [286, 214, -60], [196, 298, 8], [246, 106, 200, 0.9]];

function Tomato() {
  return WEDGES.map((wedge, i) => (
    <g key={i} transform={place(wedge)}>
      <path d="M-30 0 A30 30 0 0 0 30 0 Q0 -10 -30 0Z" fill="#D93C25" />
      <path d="M-23 1 A23 22 0 0 0 23 1 Q0 -6 -23 1Z" fill="#FF7A5E" />
      <ellipse cx="-9" cy="8" rx="3" ry="5" fill="#FFD98C" />
      <ellipse cx="9" cy="8" rx="3" ry="5" fill="#FFD98C" />
    </g>
  ));
}

const CHUNKS = [[148, 172, -24], [236, 256, 18], [250, 166, 40], [164, 244, 12]];

function Chicken() {
  return CHUNKS.map((chunk, i) => (
    <g key={i} transform={place(chunk)}>
      <path d="M-34 4 C-38 -16 -14 -26 6 -24 C28 -22 40 -8 34 8 C28 24 2 26 -12 24 C-24 22 -32 16 -34 4Z" fill="#B8632A" />
      <path d="M-30 0 C-32 -14 -12 -23 6 -21 C24 -19 34 -8 29 4 C24 16 2 18 -10 16 C-22 15 -28 10 -30 0Z" fill="#E0914E" />
      <Stroke d="M-14 -13 L-4 10 M2 -15 L12 9" color="#9C4F1E" width={5} />
    </g>
  ));
}

const COINS = [[128, 238], [214, 134], [282, 176], [226, 278], [152, 146], [178, 214]];

function Carrot() {
  return COINS.map(([cx, cy]) => (
    <g key={cx}>
      <circle cx={cx} cy={cy} r="19" fill="#E06E12" />
      <circle cx={cx} cy={cy - 1} r="16" fill="#FF8B2B" />
      <circle cx={cx} cy={cy - 1} r="7" fill="#FFB266" />
    </g>
  ));
}

const SLICES = [[136, 122, -34], [284, 256, 44], [156, 284, 200], [268, 132, 28], [108, 178, -70]];

function Mushroom() {
  return SLICES.map((slice, i) => (
    <path
      key={i}
      transform={place(slice)}
      d="M-26 4 C-26 -16 -12 -24 0 -24 C12 -24 26 -16 26 4 Q26 10 20 10 H9 C8 16 9 20 10 24 H-10 C-9 20 -8 16 -9 10 H-20 Q-26 10 -26 4Z"
      fill="#EBC792"
      stroke="#A9693B"
      strokeWidth="5"
      strokeLinejoin="round"
    />
  ));
}

function Cheese() {
  return SHAVINGS.map(({ x, y, rotate }, i) => (
    <rect
      key={i}
      x={x - 15}
      y={y - 4}
      width="30"
      height="8"
      rx="4"
      fill={i % 3 ? '#FFE08A' : '#FFC02E'}
      transform={`rotate(${rotate} ${x} ${y})`}
    />
  ));
}

const LEAVES = [[92, 170, -40, 0.62], [300, 170, 40, 0.66], [250, 322, 150, 0.6], [140, 310, 210, 0.6], [214, 92, 10, 0.5]];

function Spinach() {
  return LEAVES.map((leaf, i) => (
    <g key={i} transform={place(leaf)}>
      <path d="M0 36 C-26 18 -26 -20 0 -40 C26 -20 26 18 0 36Z" fill="#2F8340" />
      <Stroke d="M0 34 V-26" color="#8CCB6B" width={4} />
    </g>
  ));
}

const EGG_WHITE =
  'M196 128 C232 118 262 146 268 176 C282 206 262 246 230 252 C204 272 160 262 146 236 C120 218 128 178 148 164 C156 142 174 132 196 128Z';

function Eggs() {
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

// Any ingredient without a drawing shows up as a sprinkle, on a soup if nothing else fills the plate.
function Soup() {
  return (
    <>
      <path d={BED} fill="#D9702E" />
      <path d={BED_TOP} fill="#EE8F45" />
    </>
  );
}

function Sprinkle() {
  return HERBS.map(({ x, y }, i) => <circle key={i} cx={x} cy={y} r="6" fill={i % 2 ? '#8CCB6B' : '#49A552'} />);
}

// Bottom to top.
const LAYERS = [
  ['rice', Rice],
  ['pasta', Pasta],
  ['onion', Onion],
  ['tomato', Tomato],
  ['mushroom', Mushroom],
  ['carrot', Carrot],
  ['chicken', Chicken],
  ['cheese', Cheese],
  ['spinach', Spinach],
  ['eggs', Eggs],
];

// A plate seen from above, composed from the ingredients of the recipe.
// Passing one more ingredient at a time shows the dish building up.
export default function Dish({ ingredients = [], size = 484, title, ...props }) {
  const has = (id) => ingredients.includes(id);
  const hasUndrawn = ingredients.some((id) => !hasDrawing(id));
  return (
    <Svg title={title} viewBox="0 0 400 400" width={size} height={size} {...props}>
      <circle cx="200" cy="200" r="194" fill="#FFFDF8" />
      <circle cx="200" cy="200" r="194" fill="none" stroke="#F0DDBB" strokeWidth="6" />
      <circle cx="200" cy="200" r="150" fill="#F8EAD0" />
      {hasUndrawn && !has('rice') && !has('pasta') && <Soup />}
      {LAYERS.map(([id, Layer]) => has(id) && <Layer key={id} detailed={size > 160} overRice={has('rice')} />)}
      {hasUndrawn && <Sprinkle />}
    </Svg>
  );
}
