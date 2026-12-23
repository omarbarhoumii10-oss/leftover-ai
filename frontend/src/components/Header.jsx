import { NavLink } from 'react-router';
import { LeafIcon } from '../art/icons.jsx';
import Logo from './Logo.jsx';
import './Header.css';

export default function Header() {
  // Stays at 0 until feat/impact counts cooked dishes.
  const co2Kg = 0;
  return (
    <header className="header">
      <Logo />
      <nav className="header-nav" aria-label="Main">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/recipes">Recipes</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <span className="co2-badge">
        <LeafIcon />
        <span>
          {co2Kg} kg CO<sub>2</sub> saved
        </span>
      </span>
    </header>
  );
}
