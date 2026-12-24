import { Link, NavLink } from 'react-router';
import { LeafIcon } from '../art/icons.jsx';
import { weight } from '../lib/format.js';
import { co2GramsSaved } from '../lib/impact.js';
import { useKitchen } from '../state/KitchenProvider.jsx';
import Logo from './Logo.jsx';
import './Header.css';

export default function Header() {
  const { impact } = useKitchen();
  return (
    <header className="header">
      <Logo />
      <nav className="header-nav" aria-label="Main">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/recipes">Recipes</NavLink>
        <NavLink to="/impact">My impact</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <Link to="/impact" className="co2-badge">
        <LeafIcon />
        <span>
          ~{weight(co2GramsSaved(impact.grams))} CO<sub>2</sub>
          <span className="co2-badge-word"> avoided</span>
        </span>
      </Link>
    </header>
  );
}
