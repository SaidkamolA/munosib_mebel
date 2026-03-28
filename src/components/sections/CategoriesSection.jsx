import { categories } from '../../data/categories';
import { useLanguage } from '../../i18n/LanguageContext';
import { CategoryCard } from '../ui/CategoryCard';
import { Container } from '../ui/Container';

export function CategoriesSection() {
  const { t } = useLanguage();

  return (
    <section id="products" className="bg-surface px-4 py-20 sm:px-6 md:px-8 md:py-28 lg:px-20 lg:py-32">
      <Container>
        <div className="mb-12 flex flex-col items-end justify-between gap-8 md:mb-20 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="mb-3 block font-label text-xs uppercase tracking-[0.3em] text-outline md:mb-4">
              {t.categories.label}
            </span>
            <h2 className="font-headline text-3xl font-bold text-primary sm:text-4xl md:text-5xl">
              {t.categories.title}
            </h2>
          </div>
          <p className="max-w-md text-on-surface-variant">{t.categories.intro}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {categories.map((cat) => {
            const item = t.categories.items[cat.id];
            const cta =
              cat.variant === 'consult' ? t.categories.consultDesigner : t.categories.explore;
            return (
              <CategoryCard
                key={cat.id}
                title={item.title}
                imageSrc={cat.image}
                imageAlt={item.imageAlt}
                ctaLabel={cta}
                onActivate={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
}
