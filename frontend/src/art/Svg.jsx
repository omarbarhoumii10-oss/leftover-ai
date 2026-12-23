// Decorative by default. Pass a title to describe the picture to screen readers.
export function Svg({ title, children, ...props }) {
  const a11y = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" {...a11y} {...props}>
      {children}
    </svg>
  );
}

export function Stroke({ d, color, width, ...props }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    />
  );
}
