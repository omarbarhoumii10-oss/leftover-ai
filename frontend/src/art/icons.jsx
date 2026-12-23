import { Sparkle } from './effects.jsx';
import { Stroke, Svg } from './Svg.jsx';

export function CheckIcon({ size = 20, width = 4 }) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size}>
      <Stroke d="M5 13l5 5 9-11" color="currentColor" width={width} />
    </Svg>
  );
}

export function BinIcon({ size = 56 }) {
  return (
    <Svg viewBox="0 0 100 100" width={size} height={size}>
      <path d="M22 34 H78 L72 84 Q71 92 63 92 H37 Q29 92 28 84Z" fill="#6DB8AC" />
      <rect x="16" y="22" width="68" height="14" rx="7" fill="#3F7F78" />
      <rect x="40" y="12" width="20" height="14" rx="6" fill="#3F7F78" />
      <path d="M50 78 C34 70 34 54 48 46 C64 50 66 68 50 78Z" fill="#F2FBF8" />
      <Stroke d="M50 76 V60" color="#3F7F78" width={3} />
    </Svg>
  );
}

export function RecipeBookIcon({ size = 56 }) {
  return (
    <Svg viewBox="0 0 100 100" width={size} height={size}>
      <rect x="16" y="14" width="66" height="76" rx="10" fill="#B9548A" />
      <rect x="16" y="14" width="14" height="76" rx="7" fill="#973F6F" />
      <Sparkle x={56} y={50} size={22} color="#FFCF5C" />
      <Sparkle x={72} y={28} size={8} color="#FFF8EC" />
    </Svg>
  );
}

export function LeafIcon({ size = 24 }) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size}>
      <path d="M4 20 C2 9 9 3 21 3 C21 15 15 22 4 20Z" fill="#3E9A4B" />
      <Stroke d="M4 20 C8 14 11 11 16 8" color="#BFE08A" width={2} />
    </Svg>
  );
}

export function ClockIcon({ size = 16 }) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size}>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="3" />
      <Stroke d="M12 7v5l3 2" color="currentColor" width={3} />
    </Svg>
  );
}

export function CloseIcon({ size = 15 }) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size}>
      <Stroke d="M5 5l14 14 M19 5L5 19" color="currentColor" width={3.4} />
    </Svg>
  );
}

export function PlusIcon({ size = 24 }) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size}>
      <Stroke d="M12 5v14 M5 12h14" color="currentColor" width={3} />
    </Svg>
  );
}

export function MinusIcon({ size = 24 }) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size}>
      <Stroke d="M5 12h14" color="currentColor" width={3} />
    </Svg>
  );
}

export function SearchIcon({ size = 24 }) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size}>
      <Stroke d="M16 16l5 5 M18 10.5a7.5 7.5 0 1 1 -15 0a7.5 7.5 0 0 1 15 0" color="currentColor" width={2.6} />
    </Svg>
  );
}
