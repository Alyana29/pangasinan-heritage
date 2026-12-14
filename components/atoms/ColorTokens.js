/** Visual reference of the CSS color tokens declared in app/globals.css. */
export const COLOR_TOKENS = [
  ['--color-primary', '#0b5d6b'],
  ['--color-primary-dark', '#07414b'],
  ['--color-accent', '#9a3b12'],
  ['--color-bg', '#f7f5f0'],
  ['--color-surface', '#ffffff'],
  ['--color-text', '#1d2529'],
  ['--color-muted', '#4f5b62'],
  ['--color-focus', '#c2410c'],
];

export default function ColorTokens() {
  return (
    <div className="swatches">
      {COLOR_TOKENS.map(([name, hex]) => (
        <div className="swatch" key={name}>
          <span style={{ background: `var(${name})` }} />
          {name}<br />{hex}
        </div>
      ))}
    </div>
  );
}
