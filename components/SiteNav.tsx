'use client';

import { useEffect, useState } from 'react';

const links = ['Work', 'Leadership', 'Builds', 'About'];

export function SiteNav({ section }: { section?: string }) {
  const [active, setActive] = useState('');
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const sections = ['work', 'scale', 'markets', 'library', 'leadership', 'builds', 'writing', 'about', 'contact']
      .map(id => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const update = () => {
      const y = window.scrollY;
      if (y < 90 || y < last - 6) setCompact(false);
      else if (y > last + 6) setCompact(true);
      if (Math.abs(y - last) > 6) last = y;
      let current = section === 'projects' ? 'builds' : section === 'work' ? 'work' : '';
      for (const el of sections) {
        if (el.getBoundingClientRect().top <= 118)
          current = ['scale', 'markets', 'library'].includes(el.id) ? 'work' : el.id;
      }
      if (y + innerHeight >= document.documentElement.scrollHeight - 2) current = 'contact';
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [section]);

  return (
    <header className="siteRail" data-compact={compact}>
      <div className="rail bound">
        <a href="/#top" className="wordmark">Joydeep Sarkar<span>.</span></a>
        <nav aria-label="Portfolio">
          {links.map(label => {
            const id = label.toLowerCase();
            return <a key={id} href={'/#' + id} aria-current={active === id ? 'location' : undefined}>{label}</a>;
          })}
        </nav>
        <a className="file" href="#contact" aria-current={active === 'contact' ? 'location' : undefined}>Contact</a>
      </div>
    </header>
  );
}
