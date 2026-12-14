import './globals.css';
import PageLayout from '@/components/templates/PageLayout';
import { asset } from '@/lib/asset';

export const metadata = {
  title: { default: 'Pangasinan Heritage Digital Showcase', template: '%s | Pangasinan Heritage' },
  description: 'Discover heritage sites of Pangasinan: Hundred Islands, Cape Bolinao Lighthouse, Balungao springs and more.',
  icons: { icon: asset('/images/hundred-islands.svg') },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><PageLayout>{children}</PageLayout></body>
    </html>
  );
}
