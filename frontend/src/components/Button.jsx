import './Button.css';

// variant: primary, secondary, quiet. size: medium, large, huge.
export default function Button({ variant = 'primary', size = 'medium', className = '', ...props }) {
  return <button type="button" className={`button button-${variant} button-${size} ${className}`.trim()} {...props} />;
}
