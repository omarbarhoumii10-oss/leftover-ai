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
