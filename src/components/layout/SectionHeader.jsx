export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const alignCls = align === 'center' ? 'text-center' : 'text-left';

  return (
    <div className={`${alignCls} ${className}`.trim()}>
      {eyebrow ? (
        <span className="mb-4 block font-label text-xs uppercase tracking-[0.3em] text-outline">
          {eyebrow}
        </span>
      ) : null}
      {title ? (
        <h2 className="font-headline text-3xl font-bold leading-tight text-primary sm:text-4xl md:text-5xl">
          {title}
        </h2>
      ) : null}
      {description ? (
        <p className="mt-6 max-w-xl text-base leading-relaxed text-on-surface-variant md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
