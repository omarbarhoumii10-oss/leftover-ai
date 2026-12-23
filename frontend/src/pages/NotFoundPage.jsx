import Ingredient from '../art/Ingredient.jsx';
import Button from '../components/Button.jsx';
import Header from '../components/Header.jsx';
import Placeholder from '../components/Placeholder.jsx';
import { usePage } from '../lib/usePage.js';

export default function NotFoundPage() {
  usePage('Page not found');
  return (
    <>
      <Header />
      <main>
        <Placeholder
          art={<Ingredient id="leftover-box" size={200} />}
          title="Nothing on this shelf"
          action={<Button to="/">Back home</Button>}
        >
          This page does not exist.
        </Placeholder>
      </main>
    </>
  );
}
