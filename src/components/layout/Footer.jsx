import { useLanguage } from '../../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { footerEmail } from '../../data/contact';

function scrollToId(id) {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="w-full bg-surface-container px-4 py-14 sm:px-6 md:px-8 lg:px-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm space-y-6">
          <p className="font-headline text-xl font-black text-primary">Munosib Mebel</p>
          <p className="text-sm leading-relaxed text-outline">{t.footer.tagline}</p>
        </div>

        <div className="grid grid-cols-2 gap-10 md:grid-cols-3 md:gap-16">
          <div className="flex flex-col gap-4">
            <span className="mb-1 font-label text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
              {t.footer.navTitle}
            </span>
            <button
              type="button"
              onClick={() => scrollToId('top')}
              className="text-left font-label text-sm text-outline transition-colors hover:text-tertiary-fixed"
            >
              {t.nav.home}
            </button>
            <button
              type="button"
              onClick={() => scrollToId('products')}
              className="text-left font-label text-sm text-outline transition-colors hover:text-tertiary-fixed"
            >
              {t.nav.products}
            </button>
            <button
              type="button"
              onClick={() => scrollToId('about')}
              className="text-left font-label text-sm text-outline transition-colors hover:text-tertiary-fixed"
            >
              {t.nav.about}
            </button>
            <button
              type="button"
              onClick={() => scrollToId('branches')}
              className="text-left font-label text-sm text-outline transition-colors hover:text-tertiary-fixed"
            >
              {t.nav.branches}
            </button>
          </div>
          <div className="flex flex-col gap-4">
            <span className="mb-1 font-label text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
              {t.footer.socialsTitle}
            </span>
            <a
              href="https://t.me/munosib_mebel"
              className="font-label text-sm text-outline transition-colors hover:text-tertiary-fixed"
              target="_blank"
              rel="noreferrer noopener"
            >
              {t.footer.telegram}
            </a>
            <a
              href="https://instagram.com/munosibmebel.uz"
              className="font-label text-sm text-outline transition-colors hover:text-tertiary-fixed"
              target="_blank"
              rel="noreferrer noopener"
            >
              {t.footer.instagram}
            </a>
            <a
              href="#"
              className="font-label text-sm text-outline transition-colors hover:text-tertiary-fixed"
            >
              {t.footer.facebook}
            </a>
          </div>
          <div className="col-span-2 flex flex-col gap-4 md:col-span-1">
            <span className="mb-1 font-label text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
              {t.footer.contactTitle}
            </span>
            <a href="tel:+99833373933" className="font-label text-sm text-outline">
              +998 33 373 39 33
            </a>
            <a href={`mailto:${footerEmail}`} className="font-label text-sm text-outline">
              {footerEmail}
            </a>
          </div>
        </div>

        <div className="flex w-full flex-col items-stretch gap-6 border-t border-outline-variant/10 pt-10 md:mt-0 md:w-auto md:items-end md:border-t-0 md:pt-0">
          <LanguageSwitcher />
          <p className="font-label text-xs text-outline/60">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
