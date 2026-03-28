export function ContactItem({ icon: Icon, label, value, href, external }) {
  const content = (
    <>
      <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-surface-container text-primary transition-all duration-200 group-hover:bg-primary group-hover:text-white">
        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
      </div>
      <div className="min-w-0">
        <p className="font-label text-xs uppercase tracking-widest text-outline">{label}</p>
        <p className="truncate text-lg font-bold text-primary">{value}</p>
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className="group flex min-w-0 items-center gap-6 transition-opacity hover:opacity-90"
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      >
        {content}
      </a>
    );
  }

  return <div className="group flex min-w-0 items-center gap-6">{content}</div>;
}
