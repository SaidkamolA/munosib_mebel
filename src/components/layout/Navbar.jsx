import { useCallback, useEffect, useId, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '../../i18n/LanguageContext';
import { useActiveSection } from '../../hooks/useActiveSection';

function scrollToId(id) {
  if (id === 'top' || id === '') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(id);
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function Navbar() {
  const { t } = useLanguage();
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const panelId = useId();

  const links = [
    { id: 'home', href: '#top', label: t.nav.home },
    { id: 'products', href: '#products', label: t.nav.products },
    { id: 'about', href: '#about', label: t.nav.about },
    { id: 'advantages', href: '#advantages', label: t.nav.advantages },
    { id: 'reviews', href: '#reviews', label: t.nav.reviews },
    { id: 'branches', href: '#branches', label: t.nav.branches },
    { id: 'contact', href: '#contact', label: t.nav.contact },
  ];

  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeMenu();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, closeMenu]);

  const handleNav = (e, id, hash) => {
    e.preventDefault();
    const target = id === 'home' ? 'top' : id;
    scrollToId(target);
    closeMenu();
  };

  const linkClass = (id, variant = 'desktop') => {
    const isActive = id === 'home' ? active === 'home' : active === id;
    if (variant === 'mobile') {
      return `font-label text-base transition-colors duration-200 ${
        isActive
          ? 'bg-secondary-container/70 font-bold text-primary'
          : 'font-medium text-outline hover:bg-surface-container-high'
      }`;
    }
    return `font-label transition-colors duration-200 border-b-2 pb-1 ${
      isActive
        ? 'border-tertiary-fixed font-bold text-primary'
        : 'border-transparent font-medium text-outline hover:text-primary'
    }`;
  };

  return (
    <header className="fixed top-0 z-50 w-full border-b border-transparent bg-surface/80 glass-nav transition-shadow duration-300">
      <nav
        className="mx-auto flex max-w-none items-center justify-between gap-4 px-4 py-4 sm:px-6 md:px-8 lg:px-12 xl:px-16"
        aria-label="Primary"
      >
        <a
          href="#top"
          onClick={(e) => handleNav(e, 'home', '#top')}
          className="shrink-0 font-headline text-xl font-bold text-primary sm:text-2xl"
        >
          Munosib Mebel
        </a>

        <div className="hidden items-center gap-8 lg:gap-10 md:flex">
          {links.map(({ id, href, label }) => (
            <a key={id} href={href} className={linkClass(id)} onClick={(e) => handleNav(e, id, href)}>
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          <LanguageSwitcher className="hidden md:flex" />
          <Button
            variant="solid"
            size="nav"
            className="hidden md:inline-flex"
            onClick={() => scrollToId('contact')}
          >
            {t.nav.consultation}
          </Button>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-primary transition hover:bg-surface-container md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          >
            {open ? <X className="h-6 w-6" strokeWidth={1.75} /> : <Menu className="h-6 w-6" strokeWidth={1.75} />}
          </button>
        </div>
      </nav>

      <div
        id={panelId}
        className={`fixed inset-0 z-40 bg-primary/40 backdrop-blur-sm transition-opacity duration-200 md:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
        onClick={closeMenu}
      />

      <div
        className={`fixed inset-x-0 top-[72px] z-50 mx-4 max-h-[min(80vh,calc(100vh-5rem))] overflow-y-auto rounded-b-xl border border-outline-variant/20 bg-surface/95 p-6 shadow-2xl glass-nav transition duration-200 md:hidden ${
          open
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none invisible -translate-y-2 opacity-0'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.openMenu}
      >
        <div className="flex flex-col gap-1">
          {links.map(({ id, href, label }) => (
            <a
              key={id}
              href={href}
              className={`rounded-md px-3 py-3 ${linkClass(id, 'mobile')}`}
              onClick={(e) => handleNav(e, id, href)}
            >
              {label}
            </a>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-4 border-t border-outline-variant/20 pt-6">
          <LanguageSwitcher />
          <Button variant="solid" size="nav" className="w-full" onClick={() => { scrollToId('contact'); closeMenu(); }}>
            {t.nav.consultation}
          </Button>
        </div>
      </div>
    </header>
  );
}
