import { ArrowLeft } from 'lucide-react';
import { Library } from '@/components/Explorers';
import { Frame } from '@/components/Portfolio';

const title = 'Problems I’ve worked on';
const description =
  'Product problems across lending platforms, checkout credit, scale and team leadership.';
export const metadata = {
  title,
  description,
  openGraph: { title, description, url: '/problems', images: ['/art/sections/work.webp'] },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/art/sections/work.webp'],
  },
  alternates: { canonical: '/problems' },
};

export default function Problems() {
  return (
    <Frame section="work">
      <section className="bound blockspace" id="library">
        <a href="/work" className="morelink libraryBack">
          <ArrowLeft size={15} /> All work
        </a>
        <h1>Problems I’ve worked on</h1>
        <Library />
      </section>
    </Frame>
  );
}
