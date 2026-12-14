// Prefixes public/ files with the GitHub Pages base path.
export const asset = (path) => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${path}`;
