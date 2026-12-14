import Link from 'next/link';
import Icon from '@/components/atoms/Icon';
import NavigationItem from '@/components/molecules/NavigationItem';

const LINKS = [
  { href: '/', label: 'Sites' },
  { href: '/components-preview/', label: 'Components' },
];

export default function HeaderNavigation() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link className="brand" href="/"><Icon name="pin" /> Pangasinan Heritage</Link>
        <nav aria-label="Main">
          <ul className="nav-list">
            {LINKS.map((l) => <NavigationItem key={l.href} {...l} />)}
          </ul>
        </nav>
      </div>
    </header>
  );
}
