import { notFound } from 'next/navigation';
import sites from '@/data/sites.json';
import Image from '@/components/atoms/Image';
import Button from '@/components/atoms/Button';
import Icon from '@/components/atoms/Icon';
import { Heading, Text } from '@/components/atoms/Typography';

// SSG: one static HTML file is generated per site at build time.
export const generateStaticParams = () => sites.map(({ slug }) => ({ slug }));
export const dynamicParams = false;

const find = (slug) => sites.find((s) => s.slug === slug);

export function generateMetadata({ params }) {
  const site = find(params.slug);
  return { title: site?.name, description: site?.summary };
}

export default function SitePage({ params }) {
  const site = find(params.slug);
  if (!site) notFound();
  return (
    <article className="detail">
      <Image src={`/images/${site.slug}.svg`} alt={`Illustration of ${site.name}`} priority />
      <p className="badge">{site.category}</p>
      <Heading level={1}>{site.name}</Heading>
      <Text>{site.description}</Text>
      <dl>
        <dt>Location</dt><dd>{site.location}, Pangasinan</dd>
        <dt>Contact</dt><dd>{site.contact}</dd>
      </dl>
      <Button href="/"><Icon name="back" /> Back to all sites</Button>
    </article>
  );
}
