'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, X } from 'lucide-react';

export function Picture({
  src,
  alt = '',
  style,
}: {
  src?: string;
  alt?: string;
  style?: React.CSSProperties;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    if (opened) modal.current?.showModal();
  }, [opened]);
  if (!src) return null;
  return (
    <span className="picture" style={{ width: style?.width }}>
      <a
        href={src}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          setOpened(true);
        }}
        aria-label={'Enlarge ' + alt}
      >
        <img src={src} alt={alt} loading="lazy" />
        <Maximize2 size={16} aria-hidden />
      </a>
      {opened &&
        createPortal(
          <dialog
            className="edViewer"
            onClose={() => setOpened(false)}
            ref={modal}
            aria-label={alt || 'Product screenshot'}
            onClick={(e) => {
              if (e.target === e.currentTarget) modal.current?.close();
            }}
          >
            <button
              type="button"
              aria-label="Close image"
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
            <img src={src} alt={alt} loading="lazy" />
          </dialog>,
          document.body,
        )}
    </span>
  );
}
export function Contents({ links }: { links: [string, string][] }) {
  const [active, setActive] = useState(links[0]?.[0]);
  useEffect(() => {
    const update = () => {
      const index = links.reduce((last, [id], i) => {
        const node = document.getElementById(id);
        return node &&
          node.getBoundingClientRect().top <= window.innerHeight * 0.3
          ? i
          : last;
      }, 0);
      setActive(links[index]?.[0]);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [links]);
  return (
    <aside>
      <nav aria-label="On this page" className="contents">
        <strong className="cap">On this page</strong>
        {links.map(([id, title]) => (
          <a
            key={id}
            href={'#' + id}
            aria-current={active === id ? 'location' : undefined}
          >
            {title}
          </a>
        ))}
        <a className="up" href="#top">
          Back to top ↑
        </a>
      </nav>
    </aside>
  );
}
