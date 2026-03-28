import { Button } from '../ui/Button';
import { useLanguage } from '../../i18n/LanguageContext';

const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDkPxyfzNgUXxLsBkdeMhDjR-KGEi17D7dAPTudqN16OWH5KVxCf3Rmq36uqMoLmm6sKYcQggtMOIlYW29DK5vJFaDnw8HjG2LekhhDUzCN3NgG4x2HFge2am6CuvD3inwNSicMGwZ9QRdYCplS6q19SxI5SiT4sIKlnlHe2p_exl5jd4m8WyH9tJyPH8HSmKxC05uaoIGEHvzzZupAUPBOaan6mlEFGr7WS2pYWmzsxD7ctHY0csCV39-P8nHBz6NBhciGcwxct0Ty';

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      className="relative flex min-h-[min(100svh,920px)] items-center overflow-hidden px-4 pb-16 pt-28 sm:px-6 md:min-h-[921px] md:px-12 lg:px-20"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="z-10 lg:col-span-6">
          <span className="mb-4 inline-block font-label text-[11px] uppercase tracking-[0.3em] text-outline sm:mb-6 sm:text-xs">
            {t.hero.badge}
          </span>
          <h1
            id="hero-heading"
            className="mb-6 font-headline text-4xl font-bold leading-[1.08] text-primary sm:text-5xl md:mb-8 md:text-6xl lg:text-7xl"
          >
            {t.hero.title}
          </h1>
          <p className="mb-10 max-w-lg font-body text-base font-light leading-relaxed text-on-surface-variant sm:text-lg md:mb-12">
            {t.hero.subtitle}
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Button variant="primary" size="lg" type="button" onClick={() => scrollTo('products')}>
              {t.hero.ctaPrimary}
            </Button>
            <Button variant="outline" size="lg" type="button" onClick={() => scrollTo('contact')}>
              {t.hero.ctaSecondary}
            </Button>
          </div>
        </div>

        <div className="relative h-[420px] sm:h-[520px] lg:col-span-6 lg:h-[600px]">
          <div className="absolute inset-0 z-0 -right-10 -top-10 -bottom-10 bg-surface-container-low md:-right-20 md:-top-20" />
          <img
            src={HERO_IMAGE}
            alt={t.hero.imageAlt}
            className="absolute inset-0 z-10 h-full w-full object-cover ambient-shadow"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <div className="absolute -bottom-8 -left-4 z-20 hidden bg-tertiary-fixed p-6 shadow-lg md:-bottom-10 md:-left-10 md:block md:p-8">
            <span className="serif-numbers block font-headline text-3xl font-bold text-on-tertiary-fixed md:text-4xl">
              {t.hero.statNumber}
            </span>
            <span className="mt-2 block font-label text-[10px] uppercase tracking-widest text-on-tertiary-fixed md:text-xs">
              {t.hero.statLabel}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
