import { Link } from 'react-router';
import './Logo.css';

export default function Logo({ onDark = false }) {
  return (
    <Link to="/" className={onDark ? 'logo logo-on-dark' : 'logo'} aria-label="LeftoverAI, home">
      <img src="/favicon.svg" alt="" width="44" height="44" />
      <span>
        Leftover<span className="logo-ai">AI</span>
      </span>
    </Link>
  );
}
