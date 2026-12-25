import Image from 'next/image';
import { Frame } from '@/components/Portfolio';
import lens from '@/components/Lens.module.css';
import KingfisherFlight from '@/components/KingfisherFlight';
import { HomeAsk } from '@/components/home/HomeAsk';
import { CHAT_ENABLED } from '@/lib/site';

export const metadata = {
  title: 'About Joydeep Sarkar',
  description: 'My path from engineering and branch banking to lending platforms, and a few photographs from my DSLR.',
  alternates: { canonical: '/about' },
  openGraph: { title: 'About Joydeep Sarkar', url: '/about', images: ['/art/profile.webp'] },
};

const roles = [
  ['Infosys', 'infosys.png', '2009', 'Systems engineering'],
  ['SBI', 'sbi.png', '2011', 'SME banking'],
  ['IIM Bangalore', 'iim-bangalore.svg', '2017', 'Management'],
  ['AdiFi', 'adifi.webp', '2018', 'Early-stage product'],
  ['Finvolv', 'finvolv.jpg', '2019', 'Embedded credit'],
  ['Paytm', 'paytm.png', '2022', 'Consumer lending'],
  ['M2P Fintech', 'm2p.png', '2024', 'Platform leadership'],
];

export default function About() {
  return (
    <Frame section="about">
      <article className="bound blockspace aboutStory">
        <p className="cap">About me · Bengaluru</p>
        <h1>From branch banking to <em>platforms.</em></h1>
        <p className="lead introNote">
          My first job was in engineering. At State Bank of India I saw what
          happens at a branch when a borrower asks a question the software
          can’t answer. I still start product reviews by asking who has to
          resolve the exception.
        </p>
        <div className="track">
          {roles.map(([name, , year, role]) => (
            <div key={name}>
              <span className="cap">{year}</span>
              <strong>{name}</strong>
              <small>{role}</small>
            </div>
          ))}
        </div>
        <div className="actions">
          <a className="pill" href="/work#timeline">Career timeline →</a>
          <a href="#behind-the-lens">Photography ↓</a>
        </div>
        {CHAT_ENABLED && <HomeAsk />}
        <section className={lens.lens} aria-labelledby="behind-the-lens">
          <div>
            <h2 id="behind-the-lens">Behind the lens</h2>
            <p>
              I used to photograph birds with my DSLR. I also tried my hand
              at macro photography. That’s how the beetle got in here.
            </p>
            <a className="morelink" href="https://photos.app.goo.gl/8hTMEriu6So2Wqf79">
              View more photographs ↗
            </a>
          </div>
          <div className={lens.photos}>
            <Image src="/images/lens/hover.webp" width={1119} height={612}
              alt="A pied kingfisher hovering against a pale sky" unoptimized loading="lazy" />
            <Image src="/images/lens/bee-eater.webp" width={480} height={354}
              alt="A green bee-eater perched on a curved branch" unoptimized loading="lazy" />
            <Image src="/images/lens/catch.webp" width={480} height={278}
              alt="A kingfisher holding a fish in its beak" unoptimized loading="lazy" />
            <Image src="/images/lens/beetle.webp" width={480} height={327}
              alt="A metallic blue and gold beetle on a leaf" unoptimized loading="lazy" />
          </div>
        </section>

      </article>
      <KingfisherFlight
        imageSrc="/images/lens/hover.webp"
        trigger="mount"
        direction="rtl"
        beakAngleOffsetDeg={-16}
      />
    </Frame>
  );
}
