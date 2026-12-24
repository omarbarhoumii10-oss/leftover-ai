import { PastaBow } from './ingredientArt.jsx';
import { Stroke } from './Svg.jsx';

// How each food looks once cut, for the plate. Every piece is drawn around 0,0 and is about 56 wide.

function Tomato() {
  return (
    <>
      <path d="M-30 -8 A30 30 0 0 0 30 -8 Q0 -18 -30 -8Z" fill="#D93C25" />
      <path d="M-23 -7 A23 22 0 0 0 23 -7 Q0 -14 -23 -7Z" fill="#FF7A5E" />
      <ellipse cx="-9" cy="0" rx="3" ry="5" fill="#FFD98C" />
      <ellipse cx="9" cy="0" rx="3" ry="5" fill="#FFD98C" />
    </>
  );
}

function Onion() {
  return (
    <>
      <Stroke d="M-24 10 Q-18 -18 8 -18 Q22 -17 26 -6" color="#C9649A" width={9} />
      <Stroke d="M-10 14 Q-6 -2 10 -2" color="#E3A3C4" width={7} />
    </>
  );
}

function Chicken() {
  return (
    <g transform="scale(.86)">
      <path d="M-34 4 C-38 -16 -14 -26 6 -24 C28 -22 40 -8 34 8 C28 24 2 26 -12 24 C-24 22 -32 16 -34 4Z" fill="#B8632A" />
      <path d="M-30 0 C-32 -14 -12 -23 6 -21 C24 -19 34 -8 29 4 C24 16 2 18 -10 16 C-22 15 -28 10 -30 0Z" fill="#E0914E" />
      <Stroke d="M-14 -13 L-4 10 M2 -15 L12 9" color="#9C4F1E" width={5} />
    </g>
  );
}

function Carrot() {
  return (
    <>
      <circle r="20" fill="#E06E12" />
      <circle cy="-1" r="17" fill="#FF8B2B" />
      <circle cy="-1" r="7" fill="#FFB266" />
    </>
  );
}

function Mushroom() {
  return (
    <path
      d="M-26 4 C-26 -16 -12 -24 0 -24 C12 -24 26 -16 26 4 Q26 10 20 10 H9 C8 16 9 20 10 24 H-10 C-9 20 -8 16 -9 10 H-20 Q-26 10 -26 4Z"
      fill="#EBC792"
      stroke="#A9693B"
      strokeWidth="5"
      strokeLinejoin="round"
    />
  );
}

function Cheese() {
  return (
    <>
      <rect x="-24" y="-14" width="34" height="9" rx="4.5" fill="#FFC02E" transform="rotate(-24)" />
      <rect x="-14" y="-2" width="34" height="9" rx="4.5" fill="#FFE08A" transform="rotate(18)" />
      <rect x="-20" y="8" width="30" height="9" rx="4.5" fill="#FFD25C" transform="rotate(-8)" />
    </>
  );
}

function Spinach() {
  return (
    <g transform="scale(.68)">
      <path d="M0 38 C-28 18 -28 -20 0 -40 C28 -20 28 18 0 38Z" fill="#2F8340" />
      <Stroke d="M0 36 V-26 M0 8 L-11 -4 M0 8 L11 -4" color="#8CCB6B" width={4} />
    </g>
  );
}

function Apple() {
  return (
    <>
      <path d="M-28 -8 Q0 34 28 -8 Q0 6 -28 -8Z" fill="#D8402C" />
      <path d="M-25 -9 Q0 22 25 -9 Q0 -16 -25 -9Z" fill="#FFF1C9" />
      <ellipse cx="0" cy="-2" rx="3" ry="4.5" fill="#8A5A33" />
    </>
  );
}

function BellPepper() {
  return (
    <>
      <Stroke d="M-24 -4 Q-4 -22 22 -10" color="#F2A71B" width={10} />
      <Stroke d="M-20 13 Q2 -3 24 9" color="#E8482F" width={10} />
      <Stroke d="M-17 -7 Q-4 -17 10 -14" color="#FFD36E" width={3} />
    </>
  );
}

function Bread() {
  return (
    <>
      <rect x="-20" y="-18" width="40" height="38" rx="8" fill="#B8732F" />
      <rect x="-20" y="-20" width="38" height="33" rx="8" fill="#F0C583" />
      <circle cx="-8" cy="-9" r="3" fill="#D9A25A" />
      <circle cx="6" cy="0" r="3.5" fill="#D9A25A" />
    </>
  );
}

function Broccoli() {
  return (
    <>
      <path d="M-8 2 H8 L11 24 Q0 30 -11 24Z" fill="#A9CF73" />
      <path d="M-26 0 C-32 -14 -18 -22 -12 -18 C-8 -30 10 -30 13 -18 C22 -22 32 -10 25 0 C20 11 -20 11 -26 0Z" fill="#2F8340" />
      <circle cx="-12" cy="-8" r="6" fill="#57AD5C" />
      <circle cx="3" cy="-15" r="6" fill="#57AD5C" />
      <circle cx="14" cy="-6" r="5" fill="#57AD5C" />
    </>
  );
}

function Courgette() {
  return (
    <>
      <circle r="23" fill="#3E8A3F" />
      <circle r="18" fill="#E6F0B4" />
      <Stroke d="M0 -9 V-6 M8 -4 L6 -2 M7 7 L5 5 M-7 7 L-5 5 M-8 -4 L-6 -2" color="#A9C46C" width={4} />
    </>
  );
}

function Ham() {
  return (
    <>
      <path d="M-29 6 C-32 -14 -14 -24 0 -17 C12 -25 32 -14 28 4 C26 20 8 24 -2 17 C-14 25 -27 19 -29 6Z" fill="#D9667A" />
      <path d="M-24 4 C-26 -10 -12 -18 0 -11 C11 -18 26 -10 23 3 C20 14 7 17 -2 11 C-12 18 -22 14 -24 4Z" fill="#FBAEB5" />
      <Stroke d="M-13 2 Q-6 -6 1 1 M8 -3 Q13 -5 15 1" color="#E58793" width={4} />
    </>
  );
}

function Lemon() {
  return (
    <>
      <circle r="24" fill="#F2B90F" />
      <circle r="19.5" fill="#FFF6CF" />
      <circle r="16" fill="#FFDD4A" />
      <Stroke d="M0 -16 V16 M-14 -8 L14 8 M-14 8 L14 -8" color="#FFF6CF" width={3.5} />
    </>
  );
}

function Milk() {
  return <Stroke d="M-24 6 C-18 -16 14 -18 18 -2 C20 11 -4 13 -4 2" color="#FFFFFF" width={9} />;
}

function Potato() {
  return (
    <>
      <path d="M-24 -10 L-4 -22 L24 -12 L22 12 L2 24 L-22 12Z" fill="#C98A2C" stroke="#C98A2C" strokeWidth="6" strokeLinejoin="round" />
      <path d="M-23 -10 L-4 -21 L22 -12 L2 -1Z" fill="#FFE39A" stroke="#FFE39A" strokeWidth="5" strokeLinejoin="round" />
      <path d="M-22 -3 L-1 6 V20 L-20 10Z" fill="#F5C560" stroke="#F5C560" strokeWidth="4" strokeLinejoin="round" />
    </>
  );
}

function Yoghurt() {
  return (
    <>
      <path d="M-26 4 C-30 -14 -10 -26 4 -21 C22 -22 32 -4 24 9 C18 24 -20 24 -26 4Z" fill="#E4DCEB" />
      <path d="M-22 0 C-24 -14 -8 -22 4 -17 C18 -18 26 -4 20 5 C14 16 -16 17 -22 0Z" fill="#FFFFFF" />
      <Stroke d="M-9 2 C-6 -10 10 -9 9 0" color="#E4DCEB" width={4} />
    </>
  );
}

function Pasta() {
  return (
    <g transform="scale(.62) translate(-50 -50)">
      <PastaBow />
    </g>
  );
}

function Rice() {
  return (
    <>
      {[[-14, -8, 30], [4, -14, -40], [16, 0, 70], [-4, 4, 10], [-16, 12, -30], [8, 15, 40]].map(([x, y, rotate]) => (
        <ellipse key={x} rx="9" ry="4.5" fill="#FFF3D6" stroke="#E4C88F" transform={`translate(${x} ${y}) rotate(${rotate})`} />
      ))}
    </>
  );
}

// Soft curds of scrambled egg.
export function Curd() {
  return (
    <>
      <path d="M-28 6 C-34 -10 -18 -22 -6 -16 C2 -28 24 -22 24 -8 C36 0 26 20 12 16 C4 26 -24 24 -28 6Z" fill="#F0B52E" />
      <path d="M-24 1 C-28 -10 -16 -18 -6 -12 C3 -23 20 -17 20 -7 C29 0 20 12 9 9 C1 18 -20 16 -24 1Z" fill="#FFDC6B" />
    </>
  );
}

export function BoiledEgg() {
  return (
    <>
      <path d="M0 -29 C15 -29 24 -8 24 5 C24 19 13 27 0 27 C-13 27 -24 19 -24 5 C-24 -8 -15 -29 0 -29Z" fill="#E9D9BC" />
      <path d="M0 -26 C13 -26 21 -7 21 4 C21 16 12 23 0 23 C-12 23 -21 16 -21 4 C-21 -7 -13 -26 0 -26Z" fill="#FFFFFF" />
      <circle cy="4" r="12" fill="#FFB21F" />
      <circle cx="-1" cy="2" r="10" fill="#FFC73D" />
    </>
  );
}

// Any food without a drawing: neutral dice, so that the plate does not pretend to know it.
function Diced() {
  return (
    <>
      <rect x="-23" y="-14" width="22" height="22" rx="5" fill="#C99A6B" transform="rotate(-12)" />
      <rect x="0" y="-18" width="21" height="21" rx="5" fill="#E2BC8E" transform="rotate(14)" />
      <rect x="-8" y="3" width="20" height="20" rx="5" fill="#D8AB79" transform="rotate(4)" />
    </>
  );
}

const PIECES = {
  tomato: Tomato,
  cheese: Cheese,
  rice: Rice,
  onion: Onion,
  chicken: Chicken,
  pasta: Pasta,
  spinach: Spinach,
  carrot: Carrot,
  mushroom: Mushroom,
  apple: Apple,
  'bell-pepper': BellPepper,
  bread: Bread,
  broccoli: Broccoli,
  courgette: Courgette,
  ham: Ham,
  lemon: Lemon,
  milk: Milk,
  potato: Potato,
  yoghurt: Yoghurt,
  // Not foods of the catalog: the ways to serve an egg.
  'eggs scrambled': Curd,
  'eggs boiled': BoiledEgg,
};

export function Piece({ id, x, y, rotate = 0, scale = 1 }) {
  const Drawing = Object.hasOwn(PIECES, id) ? PIECES[id] : Diced;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${Math.round(rotate)}) scale(${scale})`}>
      <Drawing />
    </g>
  );
}
