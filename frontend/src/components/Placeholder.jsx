import './Placeholder.css';

// Simple centred screen: a picture, a title, a sentence and an action.
export default function Placeholder({ art, title, children, action }) {
  return (
    <section className="placeholder">
      {art}
      <h1>{title}</h1>
      <p>{children}</p>
      {action}
    </section>
  );
}
