import { BadgeCheck, Leaf } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

const WORKSHOP_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD45_ulvSoncLWxBndSt3Cu7waUT9scoio-JglrhxIx_0wlCMGPIiApbokOImN0Fy6XQ01rdCCIEF8EWivaUXZPPxjWsKDSDDdJkY_JoA2IA1y8Xen3QVgYL4E_o80L2_RaMrwcrYNsdXBgXYorZNiItBsHJhksc3R66ALO2Y_tKxASppRMIsOpPF_HbfACmPoiwb1fBl7r798L1R0gOiNJqMVl0J9YYSSfu5oU21f7NkA5J3X50O778UgtdzlHpxAOn8QgpFkDYzlJ';

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="bg-surface-container px-4 py-20 sm:px-6 md:px-8 md:py-28 lg:px-20 lg:py-32"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-16 md:grid-cols-2 md:gap-20 lg:gap-24">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden bg-surface-container-highest">
              <img
                src={WORKSHOP_IMAGE}
                alt={t.about.workshopAlt}
                className="h-full w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute top-1/2 right-0 z-10 hidden -translate-y-1/2 translate-x-0 bg-primary p-8 text-on-primary md:right-0 md:block lg:-right-12">
              <p className="serif-numbers mb-2 font-headline text-4xl font-bold md:text-5xl">{t.about.statValue}</p>
              <p className="font-label text-[10px] uppercase tracking-widest opacity-80 md:text-xs">
                {t.about.statLabel}
              </p>
            </div>
          </div>

          <div>
            <h2 id="about-heading" className="mb-6 font-headline text-3xl font-bold leading-snug text-primary sm:text-4xl">
              {t.about.title}
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-on-surface-variant">{t.about.body}</p>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="flex gap-4">
                <BadgeCheck className="h-8 w-8 shrink-0 text-primary sm:h-9 sm:w-9" strokeWidth={1.5} aria-hidden />
                <div>
                  <h3 className="font-bold text-primary">{t.about.qualityTitle}</h3>
                  <p className="text-sm text-on-surface-variant">{t.about.qualityDesc}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Leaf className="h-8 w-8 shrink-0 text-primary sm:h-9 sm:w-9" strokeWidth={1.5} aria-hidden />
                <div>
                  <h3 className="font-bold text-primary">{t.about.ecoTitle}</h3>
                  <p className="text-sm text-on-surface-variant">{t.about.ecoDesc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
