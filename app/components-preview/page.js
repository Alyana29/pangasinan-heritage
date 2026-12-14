import sites from '@/data/sites.json';
import Button from '@/components/atoms/Button';
import ColorTokens from '@/components/atoms/ColorTokens';
import Icon from '@/components/atoms/Icon';
import Image from '@/components/atoms/Image';
import { Heading, Text } from '@/components/atoms/Typography';
import HeritageCard from '@/components/molecules/HeritageCard';
import NavigationItem from '@/components/molecules/NavigationItem';

export const metadata = { title: 'Components', description: 'Atomic design component previews.' };

const Box = ({ id, title, dark, children }) => (
  <section>
    <h2 className="heading heading-2">{title}</h2>
    <div className="preview" id={id} style={dark ? { background: 'var(--color-primary-dark)' } : undefined}>{children}</div>
  </section>
);

export default function ComponentsPage() {
  return (
    <>
      <Heading level={1}>Component library</Heading>
      <Text>Live previews of the atoms and molecules. The organisms appear on the home page and header.</Text>
      <Box id="p-button" title="Button"><Button>Primary</Button> <Button variant="secondary">Secondary</Button></Box>
      <Box id="p-typography" title="Typography"><p className="heading heading-1">Heading 1</p><p className="heading heading-2">Heading 2</p><p className="heading heading-3">Heading 3</p><Text>Body text</Text><Text muted>Muted text</Text></Box>
      <Box id="p-colors" title="Color tokens"><ColorTokens /></Box>
      <Box id="p-icon" title="Icon"><Icon name="search" /> search &nbsp; <Icon name="pin" /> pin &nbsp; <Icon name="back" /> back</Box>
      <Box id="p-image" title="Image"><div style={{ maxWidth: 320 }}><Image src="/images/bolinao-lighthouse.svg" alt="Illustration of a lighthouse" /></div></Box>
      <Box id="p-card" title="Heritage card"><div style={{ maxWidth: 340 }}><HeritageCard site={sites[0]} /></div></Box>
      <Box id="p-nav" title="Navigation item" dark><ul className="nav-list"><NavigationItem href="/" label="Sites" /><NavigationItem href="/components-preview/" label="Components" /></ul></Box>
    </>
  );
}
