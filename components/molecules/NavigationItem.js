'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** One header link. Marks itself with aria-current on the active page. */
export default function NavigationItem({ href, label }) {
  const path = usePathname();
  const clean = (p) => p.replace(/\/$/, '') || '/';
  return (
    <li className="nav-item">
      <Link href={href} aria-current={clean(path) === clean(href) ? 'page' : undefined}>{label}</Link>
    </li>
  );
}
