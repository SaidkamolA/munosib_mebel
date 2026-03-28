import { advantages } from '../../data/advantages';
import { useLanguage } from '../../i18n/LanguageContext';

export function AdvantagesSection() {
  const { t } = useLanguage();

  return (
    <section id="advantages" className="bg-primary px-4 py-20 text-on-primary sm:px-6 md:px-8 md:py-28 lg:px-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-12">
          <div className="lg:col-span-1">
            <h2
              id="advantages-heading"
              className="font-headline text-3xl font-bold leading-tight sm:text-4xl"
            >
              {t.advantages.title}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-3 lg:gap-12">
            {advantages.map(({ id, Icon }) => {
              const copy = t.advantages.items[id];
              return (
                <div key={id} className="space-y-4">
                  <Icon className="h-10 w-10 text-tertiary-fixed" strokeWidth={1.25} aria-hidden />
                  <h3 className="font-headline text-xl font-bold">{copy.title}</h3>
                  <p className="text-sm leading-relaxed text-primary-fixed-dim">{copy.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
