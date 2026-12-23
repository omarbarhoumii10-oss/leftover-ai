import { IngredientArt } from './ingredientArt.jsx';
import { Stroke, Svg } from './Svg.jsx';

// In filling order. `depth` 0 is the back.
const PLACES = [
  { x: 66, y: 82, scale: 0.95, rotate: 0, depth: 3 },
  { x: 168, y: 80, scale: 1, rotate: 0, depth: 4 },
  { x: 110, y: 34, scale: 1.1, rotate: 0, depth: 1 },
  { x: 208, y: 42, scale: 1.05, rotate: 12, depth: 2 },
  { x: 38, y: 46, scale: 1.05, rotate: -16, depth: 0 },
];

export default function Basket({ ingredients = [], title, width = 340, ...props }) {
  // One or two foods go at the back, where the rim does not hide them.
  const places = ingredients.length > 2 ? PLACES : PLACES.slice(2);
  const placed = ingredients
    .slice(-PLACES.length)
    .map((id, i) => ({ id, ...places[i] }))
    .sort((a, b) => a.depth - b.depth);
  return (
    <Svg title={title} viewBox="0 0 340 250" width={width} height={(width * 250) / 340} {...props}>
      <Stroke d="M52 140 C52 -24 288 -24 288 140" color="#B8743A" width={14} />
      {placed.map(({ depth, ...item }) => (
        <IngredientArt key={depth} {...item} />
      ))}
      <path d="M28 140 H312 L290 226 Q286 242 270 242 H70 Q54 242 50 226Z" fill="#D9964F" />
      <Stroke d="M42 172 H298 M50 204 H290" color="#B8743A" width={7} />
      <Stroke
        d="M84 146 L94 238 M127 146 L132 238 M170 146 V238 M213 146 L208 238 M256 146 L246 238"
        color="#EDB673"
        width={7}
      />
      <rect x="16" y="126" width="308" height="26" rx="13" fill="#B8743A" />
    </Svg>
  );
}
