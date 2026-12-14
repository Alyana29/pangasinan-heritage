import { asset } from '@/lib/asset';

/** Image atom: fixed 4:3 box (no layout shift) and lazy loading unless `priority`. */
export default function Image({ src, alt, priority = false }) {
  return (
    <img className="image" src={asset(src)} alt={alt} width="800" height="600"
      loading={priority ? 'eager' : 'lazy'} decoding="async" />
  );
}
