import './App.css';

const COLORS = ['cream', 'oat', 'yolk', 'carrot', 'tomato', 'sprout', 'leaf', 'mint', 'plum', 'aubergine'];

// Temporary page: checks that the palette and fonts load. Replaced by the Home screen in feat/home.
export default function App() {
  return (
    <main className="setup">
      <img src="/favicon.svg" alt="" width="96" height="96" />
      <h1>
        Turn your leftovers into dinner. <span>Waste nothing.</span>
      </h1>
      <p>The kitchen is being set up. The game arrives branch by branch.</p>
      <ul aria-label="Colour palette">
        {COLORS.map((name) => (
          <li key={name}>
            <span style={{ background: `var(--${name})` }} />
            {name}
          </li>
        ))}
      </ul>
    </main>
  );
}
