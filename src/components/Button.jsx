const variants = {
  primary: 'bg-brand text-ink shadow-soft hover:bg-ink hover:text-white',
  secondary: 'border-2 border-ink/15 bg-white text-ink hover:border-ink',
  light: 'bg-white text-ink hover:bg-cream',
};

// Renders a link when `href` is given and a button otherwise.
export default function Button({ href, variant = 'primary', external = false, className = '', children, ...props }) {
  const classes = `inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 py-3 text-center font-semibold transition-colors duration-200 disabled:cursor-wait disabled:opacity-70 ${variants[variant]} ${className}`;
  if (!href) return <button type="button" className={classes} {...props}>{children}</button>;
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return <a href={href} className={classes} {...externalProps} {...props}>{children}</a>;
}
