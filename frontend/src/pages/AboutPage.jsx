import Pot from '../art/Pot.jsx';
import Button from '../components/Button.jsx';
import Header from '../components/Header.jsx';
import Placeholder from '../components/Placeholder.jsx';
import { usePage } from '../lib/usePage.js';

export default function AboutPage() {
  usePage('About');
  return (
    <>
      <Header />
      <main>
        <Placeholder
          art={<Pot mood="delighted" ingredients={['carrot', 'mushroom', 'onion']} width={360} />}
          title="About LeftoverAI"
          action={<Button to="/fridge">Open my fridge</Button>}
        >
          LeftoverAI is a small cooking game against food waste. You start from what is already in your fridge, and the
          food that spoils first gets cooked first.
        </Placeholder>
      </main>
    </>
  );
}
