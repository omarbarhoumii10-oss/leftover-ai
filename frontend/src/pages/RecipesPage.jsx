import { RecipeBookIcon } from '../art/icons.jsx';
import Button from '../components/Button.jsx';
import Header from '../components/Header.jsx';
import Placeholder from '../components/Placeholder.jsx';
import { usePage } from '../lib/usePage.js';

// Placeholder, filled when recipes can be saved in feat/dish.
export default function RecipesPage() {
  usePage('Recipes');
  return (
    <>
      <Header />
      <main>
        <Placeholder
          art={<RecipeBookIcon size={160} />}
          title="Saved recipes"
          action={<Button to="/fridge">Open my fridge</Button>}
        >
          The book is empty for now. The recipes you save will be kept here.
        </Placeholder>
      </main>
    </>
  );
}
