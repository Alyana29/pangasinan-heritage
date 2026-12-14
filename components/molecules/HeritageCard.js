import Link from 'next/link';
import Image from '@/components/atoms/Image';
import Icon from '@/components/atoms/Icon';
import { Heading, Text } from '@/components/atoms/Typography';

/** Preview of one heritage site. The whole card is clickable through the title link. */
export default function HeritageCard({ site }) {
  return (
    <div className="card-wrap">
      <article className="card">
        <Image src={`/images/${site.slug}.svg`} alt={`Illustration of ${site.name}`} />
        <div className="card-body">
          <p className="badge">{site.category}</p>
          <Heading level={3}>
            <Link className="card-link" href={`/sites/${site.slug}/`}>{site.name}</Link>
          </Heading>
          <Text muted><Icon name="pin" /> {site.location}</Text>
          <Text>{site.summary}</Text>
        </div>
      </article>
    </div>
  );
}
