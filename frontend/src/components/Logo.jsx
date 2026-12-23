import './Logo.css';

export default function Logo({ onDark = false }) {
  return (
    <span className={onDark ? 'logo logo-on-dark' : 'logo'}>
      <img src="/favicon.svg" alt="" width="44" height="44" />
      <span>
        Leftover<span className="logo-ai">AI</span>
      </span>
    </span>
  );
}
