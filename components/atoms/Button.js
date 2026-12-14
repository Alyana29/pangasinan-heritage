import Link from 'next/link';

/** Button atom. Renders a link when `href` is given, otherwise a real <button>. */
export default function Button({ href, variant = 'primary', type = 'button', children, ...props }) {
  const className = `button button-${variant}`;
  if (href) return <Link href={href} className={className} {...props}>{children}</Link>;
  return <button type={type} className={className} {...props}>{children}</button>;
}
