import { seededRandom } from '../lib/random.js';
import { Svg } from './Svg.jsx';
import './effects.css';

export function Steam({ x, y, height, delay = 0, color = '#FFFFFF' }) {
  const h = height;
  return (
    <path
      className="steam"
      style={{ animationDelay: `${delay}s` }}
      d={`M${x} ${y} c-26 -${h * 0.25} 26 -${h * 0.45} 0 -${h * 0.7} c-14 -${h * 0.14} -8 -${h * 0.24} 0 -${h * 0.3}`}
      fill="none"
      stroke={color}
      strokeWidth="16"
      strokeLinecap="round"
      opacity=".8"
    />
  );
}

export function Sparkle({ x, y, size, color = '#FFFFFF' }) {
  const n = size * 0.16;
  return (
    <path
      d={`M${x} ${y - size} Q${x + n} ${y - n} ${x + size} ${y} Q${x + n} ${y + n} ${x} ${y + size} Q${x - n} ${y + n} ${x - size} ${y} Q${x - n} ${y - n} ${x} ${y - size}Z`}
      fill={color}
    />
  );
}

const CONFETTI_COLORS = ['#FFCF5C', '#FF9B3D', '#FF7A5E', '#BFE08A', '#FFFFFF'];

// Scattered around a plate in the middle of an 820x520 box, none of it on the plate.
const CONFETTI = (() => {
  const random = seededRandom(41);
  return Array.from({ length: 44 }, (_, i) => ({
    x: Math.round(22 + random() * 770),
    y: Math.round(12 + random() * 480),
    rotate: Math.round(random() * 180),
    color: CONFETTI_COLORS[i % 5],
    round: i % 3 === 0,
  })).filter(({ x, y }) => Math.hypot(x - 400, y - 262) >= 250);
})();

export function Confetti() {
  return (
    <Svg className="confetti" viewBox="0 0 820 520">
      {CONFETTI.map(({ x, y, rotate, color, round }) =>
        round ? (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill={color} />
        ) : (
          <rect key={`${x}-${y}`} x={x} y={y} width="18" height="9" rx="3" fill={color} transform={`rotate(${rotate} ${x} ${y})`} />
        ),
      )}
    </Svg>
  );
}
