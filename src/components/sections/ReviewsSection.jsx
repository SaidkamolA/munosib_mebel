import { Star } from 'lucide-react';
import { reviews } from '../../data/reviews';
import { useLanguage } from '../../i18n/LanguageContext';
import { ReviewCard } from '../ui/ReviewCard';

export function ReviewsSection() {
  const { t } = useLanguage();

  return (
    <section id="reviews" className="bg-surface-container-low px-4 py-20 sm:px-6 md:px-8 md:py-28 lg:px-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center md:mb-20">
          <h2 className="mb-6 font-headline text-3xl font-bold text-primary sm:text-4xl md:text-5xl">
            {t.reviews.title}
          </h2>
          <div className="flex justify-center gap-0.5" role="img" aria-label="5 of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-6 w-6 text-tertiary-fixed"
                fill="currentColor"
                strokeWidth={0}
                aria-hidden
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {reviews.map(({ id }) => {
            const item = t.reviews.items[id];
            return (
              <ReviewCard
                key={id}
                quote={item.quote}
                name={item.name}
                location={item.city}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
