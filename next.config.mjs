// On GitHub Pages a project site lives at /<repo-name>, so the workflow sets this variable.
// Locally it is empty and the site runs at http://localhost:3000.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default {
  output: 'export',        // Static Site Generation: writes plain HTML to /out
  trailingSlash: true,     // /sites/x/index.html, which GitHub Pages serves correctly
  basePath,
  images: { unoptimized: true },
};
