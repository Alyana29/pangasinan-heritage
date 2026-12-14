/** Heading and body text atoms. `level` sets both the HTML tag and the size. */
export function Heading({ level = 2, children }) {
  const Tag = `h${level}`;
  return <Tag className={`heading heading-${level}`}>{children}</Tag>;
}

export function Text({ muted = false, children }) {
  return <p className={muted ? 'text text-muted' : 'text'}>{children}</p>;
}
