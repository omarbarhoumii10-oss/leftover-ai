import { Svg } from '../art/Svg.jsx';
import './WasteBadge.css';

const SCALLOPS = Array.from({ length: 16 }, (_, i) => {
  const angle = (i * Math.PI) / 8;
  return [(90 + Math.cos(angle) * 70).toFixed(1), (90 + Math.sin(angle) * 70).toFixed(1)];
});

const weight = (grams) => (grams < 1000 ? `${Math.round(grams)} g` : `${(grams / 1000).toFixed(1)} kg`);

export default function WasteBadge({ grams, size = 184 }) {
  return (
    <div className="waste-badge" style={{ width: size, height: size }}>
      <Svg viewBox="0 0 180 180" width={size} height={size} fill="#FFCF5C">
        {SCALLOPS.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="17" />
        ))}
        <circle cx="90" cy="90" r="74" />
      </Svg>
      <strong style={{ fontSize: size * 0.21 }}>{weight(grams)}</strong>
      <span style={{ fontSize: Math.max(14, size * 0.09) }}>waste saved</span>
    </div>
  );
}
