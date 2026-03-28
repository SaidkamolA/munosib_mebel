export function CategoryCard({
  title,
  imageSrc,
  imageAlt,
  ctaLabel,
  onActivate,
}) {
  return (
    <article className="group relative aspect-square cursor-pointer overflow-hidden bg-surface-container-lowest ambient-shadow transition-shadow duration-300 hover:shadow-[0_28px_56px_rgba(24,29,26,0.09)]">
      <button
        type="button"
        onClick={onActivate}
        className="absolute inset-0 z-30 block h-full w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-tertiary-fixed"
        aria-label={`${title}. ${ctaLabel}`}
      >
        <span className="sr-only">
          {title} — {ctaLabel}
        </span>
      </button>
      <img
        src={imageSrc}
        alt={imageAlt}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        loading="lazy"
        decoding="async"
      />
      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-end bg-gradient-to-t from-primary/85 via-primary/25 to-transparent p-6 sm:p-8">
        <h3 className="mb-2 font-headline text-xl text-white sm:text-2xl">{title}</h3>
        <span className="font-label text-xs uppercase tracking-widest text-tertiary-fixed">
          {ctaLabel}
        </span>
      </div>
    </article>
  );
}
