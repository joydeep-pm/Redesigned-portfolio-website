'use client';
import { useEffect } from 'react';
import { track } from '@vercel/analytics';

export function ClickTracker() {
  useEffect(() => {
    function click(e: MouseEvent) {
      const link = e.target instanceof Element ? e.target.closest('a') : null;
      const path = link?.getAttribute('href') || '';
      if (path.startsWith('/work/')) track('case_open', { path });
      if (path === '/resume.pdf') track('resume_click');
      if (path.startsWith('mailto:') || path.includes('linkedin.com/in/')) track('contact_click');
    }
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, []);
  return null;
}
