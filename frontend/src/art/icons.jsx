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
