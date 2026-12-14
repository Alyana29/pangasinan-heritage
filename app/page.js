import sites from '@/data/sites.json';
import HeritageGrid from '@/components/organisms/HeritageGrid';
import { Heading, Text } from '@/components/atoms/Typography';

export default function HomePage() {
  return (
    <>
      <Heading level={1}>Discover Pangasinan&apos;s heritage</Heading>
      <Text>Islands, lighthouses, springs and shrines. Search by name, town or category.</Text>
      <h2 className="sr-only">Heritage sites</h2>
      <HeritageGrid sites={sites} />
    </>
  );
}
