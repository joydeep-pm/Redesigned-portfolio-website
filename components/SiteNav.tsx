'use client';

import { useEffect, useState } from 'react';

const links = [
  ['Work', '/work', 'work'],
  ['Leadership', '/#leadership', 'leadership'],
  ['Builds', '/projects', 'builds'],
  ['About', '/about', 'about'],
];

export function SiteNav({ section }: { section?: string }) {
  const [active, setActive] = useState('');
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    function followLegacyPhoto() {
      if (location.pathname === '/' && location.hash === '#behind-the-lens') {
        location.replace('/about#behind-the-lens');
      }
    }
    followLegacyPhoto();
    window.addEventListener('hashchange', followLegacyPhoto);
    let last = window.scrollY;
    const sections = (section ? ['contact'] : ['work', 'leadership', 'scale', 'markets', 'builds', 'library', 'writing', 'about', 'contact'])
      .map(id => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const update = () => {
      const y = window.scrollY;
      if (y < 90 || y < last - 6) setCompact(false);
      else if (y > last + 6) setCompact(true);
      if (Math.abs(y - last) > 6) last = y;
      let current = section === 'projects' ? 'builds' : section === 'work' ? 'work' : section === 'about' ? 'about' : '';
      for (const el of sections) {
        if (el.getClientRects().length && el.getBoundingClientRect().top <= 118)
          current = ['scale', 'markets', 'library'].includes(el.id) ? 'work' : el.id;
      }
      if (y + innerHeight >= document.documentElement.scrollHeight - 2) current = 'contact';
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('hashchange', followLegacyPhoto);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [section]);

  return (
    <header className="siteRail" data-compact={compact}>
      <div className="rail bound">
        <a href="/#top" className="wordmark">Joydeep Sarkar<span>.</span></a>
        <nav aria-label="Portfolio">
          {links.map(([label, href, id]) => (
            <a key={id} href={href} aria-current={active === id ? 'location' : undefined}>{label}</a>
          ))}
        </nav>
        <div className="railActions">
          {section && <a className="resumeLink" href="/resume.pdf">Résumé</a>}
          <a className="file" href="#contact" aria-current={active === 'contact' ? 'location' : undefined}>Contact</a>
        </div>
      </div>
    </header>
  );
}
