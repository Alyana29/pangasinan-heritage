import HeaderNavigation from '@/components/organisms/HeaderNavigation';

/** Template: shared page frame (skip link, header, main, footer). */
export default function PageLayout({ children }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <HeaderNavigation />
      <main id="main" className="container">{children}</main>
      <footer className="footer"><div className="container">Student project for the Pangasinan Heritage Digital Showcase. Images are original illustrations.</div></footer>
    </>
  );
}
