export function ReviewCard({ quote, name, location }) {
  return (
    <article className="ambient-shadow rounded-sm bg-surface-container-lowest p-8 transition-shadow duration-300 hover:shadow-[0_28px_56px_rgba(24,29,26,0.07)] sm:p-10">
      <blockquote>
        <p className="mb-8 leading-relaxed text-on-surface-variant italic">&ldquo;{quote}&rdquo;</p>
        <footer className="flex items-center gap-4">
          <div
            className="h-12 w-12 shrink-0 rounded-full bg-surface-container-highest ring-1 ring-outline-variant/30"
            aria-hidden
          />
          <div>
            <cite className="not-italic">
              <span className="font-bold text-primary">{name}</span>
            </cite>
            <p className="font-label text-xs uppercase tracking-wide text-outline">{location}</p>
          </div>
        </footer>
      </blockquote>
    </article>
  );
}
