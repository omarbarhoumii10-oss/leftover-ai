import { IngredientArt } from './ingredientArt.jsx';
import { Svg } from './Svg.jsx';

export default function Ingredient({ id, size = 104, title, ...props }) {
  return (
    <Svg title={title} viewBox="0 0 100 100" width={size} height={size} {...props}>
      <IngredientArt id={id} />
    </Svg>
  );
}
