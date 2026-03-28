import { useEffect, useState } from 'react';

const SECTION_IDS = ['products', 'about', 'advantages', 'reviews', 'branches', 'contact'];

/**
 * Tracks which section is in view for nav highlighting. "home" when near page top.
 */
export function useActiveSection() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 96) setActive('home');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observers = [];
    const rootMargin = '-42% 0px -42% 0px';

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && window.scrollY >= 80) {
              setActive(id);
            }
          });
        },
        { root: null, rootMargin, threshold: 0 },
      );
      obs.observe(el);
      observers.push(obs);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  return active;
}
