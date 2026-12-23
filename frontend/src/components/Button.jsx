import { Link } from 'react-router';
import './Button.css';

// variant: primary, secondary, quiet. size: medium, large, huge.
// With `to`, it renders a link that looks like a button.
export default function Button({ to, variant = 'primary', size = 'medium', className = '', ...props }) {
  const classes = `button button-${variant} button-${size} ${className}`.trim();
  if (to) return <Link to={to} className={classes} {...props} />;
  return <button type="button" className={classes} {...props} />;
}
