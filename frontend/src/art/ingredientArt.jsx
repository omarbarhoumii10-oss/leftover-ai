import { Stroke } from './Svg.jsx';

// Every drawing fills a 100x100 box and stands on y=90.

function Tomato() {
  return (
    <>
      <path d="M50 26 C72 16 92 32 90 56 C88 78 70 90 50 90 C30 90 12 78 10 56 C8 32 28 16 50 26Z" fill="#E8482F" />
      <path d="M90 56 C88 78 70 90 50 90 C36 90 23 84 16 73 C40 84 72 76 82 34 C88 40 91 47 90 56Z" fill="#C93620" />
      <ellipse cx="29" cy="44" rx="7" ry="11" fill="#FF8F75" transform="rotate(28 29 44)" />
      <path
        d="M50 30 C42 38 32 36 27 31 C35 29 40 26 44 24 C40 20 38 16 39 11 C45 13 49 17 51 21 C54 14 59 11 65 11 C64 17 61 21 57 24 C63 25 68 28 73 33 C64 37 56 36 50 30Z"
        fill="#3E9A4B"
      />
    </>
  );
}

function Eggs() {
  return (
    <>
      <path d="M66 30 C80 30 92 52 92 67 C92 81 80 90 66 90 C52 90 42 81 42 67 C42 52 52 30 66 30Z" fill="#E9B27C" />
      <path d="M36 22 C52 22 64 46 64 63 C64 80 52 90 36 90 C20 90 8 80 8 63 C8 46 20 22 36 22Z" fill="#F8DDBB" />
      <path d="M64 63 C64 80 52 90 36 90 C24 90 15 85 11 76 C32 86 54 74 55 38 C60 46 64 55 64 63Z" fill="#EFC898" />
      <ellipse cx="26" cy="46" rx="6" ry="11" fill="#FFF4E3" transform="rotate(22 26 46)" />
    </>
  );
}

function Cheese() {
  return (
    <>
      <path d="M8 56 L70 22 C84 26 92 40 92 56Z" fill="#FFE08A" />
      <path d="M8 56 H92 V84 Q92 90 86 90 H14 Q8 90 8 84Z" fill="#FFC02E" />
      <ellipse cx="30" cy="74" rx="9" ry="8" fill="#E39E12" />
      <ellipse cx="62" cy="68" rx="6" ry="5.5" fill="#E39E12" />
      <path d="M92 72 A9 9 0 0 0 92 88Z" fill="#E39E12" />
      <ellipse cx="60" cy="42" rx="8" ry="4" fill="#F2BC3A" />
    </>
  );
}

function Rice() {
  return (
    <>
      <path d="M14 52 C16 24 36 16 50 16 C66 16 84 24 86 52Z" fill="#FBEBC8" />
      <Stroke
        d="M30 40l5-3 M44 28l5 3 M60 30l5-3 M70 42l-5-3 M50 42l5 2 M38 48l4-3 M58 50l5-2"
        color="#C9A96B"
        width={3.4}
      />
      <path d="M8 50 H92 C92 72 78 86 66 88 H34 C22 86 8 72 8 50Z" fill="#3F8F9B" />
      <path d="M92 50 C92 72 78 86 66 88 H40 C66 82 78 68 80 50Z" fill="#2F7480" />
      <Stroke d="M20 62 C22 68 26 73 30 76" color="#8CCAD0" width={4} />
    </>
  );
}

function Onion() {
  return (
    <>
      <path d="M50 12 C53 30 90 34 90 62 C90 80 70 89 50 89 C30 89 10 80 10 62 C10 34 47 30 50 12Z" fill="#B9548A" />
      <path d="M90 62 C90 80 70 89 50 89 C40 89 30 87 23 82 C60 86 78 66 66 34 C80 40 90 48 90 62Z" fill="#973F6F" />
      <Stroke d="M44 32 C26 42 22 62 34 82 M51 34 C48 50 48 68 51 84" color="#DE8FB8" width={3} />
      <Stroke d="M44 90 l-3 5 M50 90 v6 M56 90 l3 5" color="#C9A27A" width={3} />
    </>
  );
}

function Chicken() {
  return (
    <>
      <Stroke d="M62 62 L80 80" color="#F1D9B5" width={13} />
      <circle cx="86" cy="78" r="8" fill="#F1D9B5" />
      <circle cx="78" cy="87" r="8" fill="#F1D9B5" />
      <path d="M68 68 C58 78 30 72 18 54 C6 36 14 14 36 12 C60 10 82 44 68 68Z" fill="#D67F3A" />
      <path d="M68 68 C58 78 30 72 18 54 C36 66 62 60 62 30 C72 44 75 58 68 68Z" fill="#B8632A" />
      <Stroke d="M26 34 C28 27 33 23 39 23" color="#F3B27A" width={6} />
    </>
  );
}

const BOW = 'M8 22 Q44 38 50 42 Q56 38 92 22 Q84 50 92 78 Q56 60 50 58 Q44 60 8 78 Q16 50 8 22Z';
const PINCH = 'M42 42 Q50 50 42 58 M58 42 Q50 50 58 58';

export function PastaBow() {
  return (
    <>
      <path d={BOW} fill="#FFD36E" />
      <Stroke d={`${PINCH} M20 36 L32 44 M20 64 L32 56 M80 36 L68 44 M80 64 L68 56`} color="#DE9F2C" width={4} />
    </>
  );
}

function Pasta() {
  return (
    <>
      <g transform="translate(22 6) scale(.68) rotate(14 50 50)">
        <path d={BOW} fill="#EDB23F" />
        <Stroke d={PINCH} color="#C98C1E" width={4} />
      </g>
      <g transform="translate(4 32) scale(.8 .72) rotate(-10 50 50)">
        <PastaBow />
      </g>
    </>
  );
}

function Leaf({ rotate, scale, color }) {
  return (
    <g transform={`translate(50 88) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 C-26 -18 -26 -56 0 -76 C26 -56 26 -18 0 0Z" fill={color} />
      <Stroke d="M0 4 V-60 M0 -22 L-12 -34 M0 -22 L12 -34 M0 -40 L-9 -50 M0 -40 L9 -50" color="#8CCB6B" width={3} />
    </g>
  );
}

function Spinach() {
  return (
    <>
      <Leaf rotate={-38} scale={0.86} color="#2F8340" />
      <Leaf rotate={38} scale={0.86} color="#2F8340" />
      <Leaf rotate={0} scale={1.02} color="#49A552" />
    </>
  );
}

function Carrot() {
  return (
    <g transform="rotate(38 50 50)">
      <Stroke d="M50 26 C44 16 40 10 36 4 M50 26 V0 M50 26 C56 16 60 10 65 5" color="#3E9A4B" width={7} />
      <path d="M33 32 C33 22 67 22 67 32 C67 56 56 92 50 98 C44 92 33 56 33 32Z" fill="#FF8B2B" />
      <path d="M67 32 C67 56 56 92 50 98 C52 76 58 50 56 25 C63 26 67 28 67 32Z" fill="#E06E12" />
      <Stroke d="M36 44 H46 M54 58 H61 M42 70 H49" color="#C95C08" width={3} />
    </g>
  );
}

function Mushroom() {
  return (
    <>
      <path d="M38 52 H62 C61 66 64 76 67 84 Q68 90 60 90 H40 Q32 90 33 84 C36 76 39 66 38 52Z" fill="#FBE9CF" />
      <path d="M54 52 H62 C61 66 64 76 67 84 Q68 90 60 90 H52 C57 78 56 64 54 52Z" fill="#E8CDA4" />
      <path d="M8 54 C8 28 28 14 50 14 C72 14 92 28 92 54 Q92 62 82 62 H18 Q8 62 8 54Z" fill="#B97A4B" />
      <ellipse cx="34" cy="34" rx="9" ry="6" fill="#E2AC7D" transform="rotate(-24 34 34)" />
      <ellipse cx="62" cy="30" rx="6" ry="4" fill="#E2AC7D" />
      <ellipse cx="74" cy="46" rx="6" ry="5" fill="#E2AC7D" />
    </>
  );
}

function Apple() {
  return (
    <>
      <path d="M50 30 C66 18 91 28 90 54 C89 76 72 91 60 90 Q50 87 40 90 C28 91 11 76 10 54 C9 28 34 18 50 30Z" fill="#D8402C" />
      <path d="M90 54 C89 76 72 91 60 90 Q50 87 40 90 C33 90 25 85 19 77 C50 84 76 66 78 30 C86 35 91 43 90 54Z" fill="#B92F1B" />
      <ellipse cx="27" cy="46" rx="6" ry="11" fill="#FF8F75" transform="rotate(24 27 46)" />
      <Stroke d="M50 32 Q49 20 55 10" color="#7A4A28" width={6} />
      <path d="M56 20 C62 8 76 6 84 10 C80 22 68 26 56 20Z" fill="#3E9A4B" />
    </>
  );
}

function BellPepper() {
  return (
    <>
      <path d="M50 28 C62 18 92 22 90 48 C89 70 78 90 66 90 Q58 90 50 86 Q42 90 34 90 C22 90 11 70 10 48 C8 22 38 18 50 28Z" fill="#FFC02E" />
      <path d="M90 48 C89 70 78 90 66 90 Q58 90 50 86 C70 80 78 52 72 23 C84 25 91 34 90 48Z" fill="#E39E12" />
      <Stroke d="M50 34 C44 50 44 68 50 82" color="#E39E12" width={4} />
      <Stroke d="M22 40 C20 48 22 56 25 62" color="#FFE79A" width={6} />
      <path d="M32 27 C38 18 62 18 68 27 C60 34 54 30 50 34 C46 30 40 34 32 27Z" fill="#3E9A4B" />
      <Stroke d="M50 24 Q50 14 58 10" color="#3E9A4B" width={8} />
    </>
  );
}

function Bread() {
  return (
    <>
      <path d="M18 44 C2 26 26 12 50 14 C76 12 98 26 82 44 V80 Q82 90 72 90 H28 Q18 90 18 80Z" fill="#B8732F" />
      <path d="M26 44 C12 30 32 20 50 21 C68 20 88 30 74 44 V76 Q74 83 67 83 H33 Q26 83 26 76Z" fill="#F0C583" />
      <Stroke d="M38 38 h6 M58 34 h6 M36 58 h5 M56 54 h6 M46 72 h6" color="#D9A25A" width={5} />
    </>
  );
}

function Broccoli() {
  return (
    <>
      <path d="M40 52 H60 L64 82 Q64 90 56 90 H44 Q36 90 36 82Z" fill="#A9CF73" />
      <path d="M52 52 H60 L64 82 Q64 90 56 90 H50 C56 80 55 66 52 52Z" fill="#86B251" />
      <path d="M12 52 C2 40 12 26 24 28 C26 12 46 6 54 16 C66 8 82 18 78 30 C92 32 96 48 86 56 C76 66 22 66 12 52Z" fill="#2F8340" />
      <circle cx="30" cy="38" r="9" fill="#57AD5C" />
      <circle cx="50" cy="26" r="9" fill="#57AD5C" />
      <circle cx="68" cy="40" r="8" fill="#57AD5C" />
      <circle cx="48" cy="48" r="6" fill="#57AD5C" />
    </>
  );
}

function Courgette() {
  return (
    <g transform="rotate(-38 50 50)">
      <rect x="0" y="34" width="92" height="32" rx="16" fill="#3E8A3F" />
      <path d="M2 56 H88 C86 62 82 66 76 66 H16 C9 66 4 62 2 56Z" fill="#2C6B30" />
      <Stroke d="M18 43 H50 M60 43 H70" color="#8CCB6B" width={5} />
      <path d="M88 42 H98 Q102 50 98 58 H88Z" fill="#A9CF73" />
    </g>
  );
}

function Ham() {
  return (
    <>
      <path d="M12 56 C6 30 28 12 54 14 C80 16 96 36 90 60 C86 80 66 92 44 90 C26 88 15 76 12 56Z" fill="#D9667A" />
      <path d="M19 55 C14 34 32 20 54 22 C75 24 88 40 83 58 C79 74 63 84 45 82 C30 81 21 71 19 55Z" fill="#FBAEB5" />
      <circle cx="58" cy="44" r="10" fill="#FFF1E2" />
      <circle cx="58" cy="44" r="4" fill="#E9CFB4" />
      <Stroke d="M32 50 Q34 38 42 33 M40 68 Q52 74 64 67" color="#E58793" width={5} />
    </>
  );
}

function Lemon() {
  return (
    <g transform="rotate(-24 50 54)">
      <path d="M4 54 Q10 50 14 46 C22 26 38 20 52 20 C68 20 80 28 87 46 Q92 50 97 54 Q92 60 87 63 C80 80 68 88 52 88 C38 88 22 82 14 63 Q8 60 4 54Z" fill="#FFD63D" />
      <path d="M97 54 Q92 60 87 63 C80 80 68 88 52 88 C40 88 28 84 20 74 C48 82 76 66 78 32 C82 36 85 41 87 46 Q92 50 97 54Z" fill="#F2B90F" />
      <Stroke d="M28 44 C32 36 38 32 45 31" color="#FFF1A8" width={6} />
    </g>
  );
}

function Milk() {
  return (
    <>
      <path d="M26 36 L38 16 H64 L76 36Z" fill="#D5E8F3" />
      <rect x="34" y="8" width="34" height="12" rx="4" fill="#4B8FC4" />
      <rect x="24" y="34" width="54" height="56" rx="6" fill="#FFFFFF" />
      <path d="M62 34 H72 Q78 34 78 40 V84 Q78 90 72 90 H62Z" fill="#D5E8F3" />
      <path d="M24 58 Q38 50 50 58 T78 58 V84 Q78 90 72 90 H30 Q24 90 24 84Z" fill="#6DB0DC" />
      <path d="M50 64 C56 71 58 74 58 77 A8 8 0 0 1 42 77 C42 74 44 71 50 64Z" fill="#FFFFFF" />
    </>
  );
}

function Potato() {
  return (
    <>
      <path d="M10 58 C6 34 28 20 50 22 C74 16 96 34 92 58 C90 80 70 90 50 90 C28 92 12 80 10 58Z" fill="#D9A25A" />
      <path d="M92 58 C90 80 70 90 50 90 C36 91 24 86 17 77 C50 84 80 66 80 29 C89 36 94 46 92 58Z" fill="#BD8340" />
      <Stroke d="M34 48 h7 M56 38 h6 M52 62 h7 M28 66 h5 M70 56 h5" color="#9C6A30" width={5} />
      <Stroke d="M22 46 Q26 36 36 32" color="#F2CC8F" width={6} />
    </>
  );
}

function Yoghurt() {
  return (
    <>
      <path d="M20 34 H80 L74 82 Q73 90 65 90 H35 Q27 90 26 82Z" fill="#FFFFFF" />
      <path d="M80 34 L74 82 Q73 90 65 90 H54 C64 80 68 58 67 34Z" fill="#E4DCEB" />
      <path d="M22 50 H78 L75 74 H25Z" fill="#B9548A" />
      <path d="M50 54 C56 54 60 58 58 63 C57 68 53 71 50 71 C47 71 43 68 42 63 C40 58 44 54 50 54Z" fill="#FFF8EC" />
      <rect x="14" y="24" width="72" height="13" rx="6.5" fill="#6DB8AC" />
      <path d="M78 24 H88 Q96 18 92 12 Q82 12 78 24Z" fill="#8CCDC2" />
    </>
  );
}

// Stands in for any ingredient without a drawing of its own.
function LeftoverBox() {
  return (
    <>
      <path d="M14 42 H86 L80 82 Q79 90 70 90 H30 Q21 90 20 82Z" fill="#8CCDC2" />
      <path d="M86 42 L80 82 Q79 90 70 90 H46 C66 84 74 66 74 42Z" fill="#6DB8AC" />
      <rect x="8" y="28" width="84" height="16" rx="8" fill="#FF9B3D" />
      <rect x="36" y="20" width="28" height="12" rx="6" fill="#E06E12" />
      <rect x="32" y="54" width="36" height="22" rx="6" fill="#FFF8EC" />
      <Stroke d="M39 62 H61 M39 69 H53" color="#6E5560" width={3} />
    </>
  );
}

const DRAWINGS = {
  tomato: Tomato,
  eggs: Eggs,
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
};

export const DRAWN_INGREDIENTS = Object.keys(DRAWINGS);

export const hasDrawing = (id) => Object.hasOwn(DRAWINGS, id);

// For use inside another <svg>.
export function IngredientArt({ id, x = 0, y = 0, scale = 1, rotate = 0 }) {
  const Drawing = hasDrawing(id) ? DRAWINGS[id] : LeftoverBox;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${rotate} 50 50)`}>
      <Drawing />
    </g>
  );
}
