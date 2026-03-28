import { MapPin, Phone, Clock } from 'lucide-react';

/**
 * @param {object} props
 * @param {string|number} props.branchId
 * @param {string} props.name
 * @param {string} props.address
 * @param {string} props.phone
 * @param {Array<{ key: string, day: string, range: string }>} props.hoursRows
 * @param {boolean} props.isSelected
 * @param {() => void} props.onSelect
 * @param {string} props.routeUrl
 * @param {string} props.routeLabel
 * @param {string} props.routeAriaLabel
 * @param {object} props.labels
 * @param {string} props.labels.address
 * @param {string} props.labels.phone
 * @param {string} props.labels.hours
 * @param {string} props.labels.branch
 */
export function BranchCard({
  branchId,
  name,
  address,
  phone,
  hoursRows,
  isSelected,
  onSelect,
  routeUrl,
  routeLabel,
  routeAriaLabel,
  labels,
}) {
  const selectId = `branch-select-${branchId}`;

  return (
    <article
      className={`ambient-shadow rounded-sm border transition-all duration-200 ${
        isSelected
          ? 'border-primary bg-surface-container-lowest ring-1 ring-primary/25'
          : 'border-outline-variant/30 bg-surface-container-lowest hover:border-outline/50 hover:shadow-[0_20px_40px_rgba(24,29,26,0.06)]'
      }`}
    >
      <div className="flex flex-col gap-4 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <button
            id={selectId}
            type="button"
            onClick={onSelect}
            aria-pressed={isSelected}
            aria-label={`${labels.branch}: ${name}`}
            className="min-h-[44px] flex-1 rounded-md text-left font-headline text-lg font-bold leading-snug text-primary transition hover:text-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {name}
          </button>
          <span
            className={`mt-0.5 hidden h-2.5 w-2.5 shrink-0 rounded-full sm:block ${
              isSelected ? 'bg-primary' : 'bg-outline/40'
            }`}
            aria-hidden
          />
        </div>

        <div className="space-y-3 text-sm text-on-surface-variant">
          <p className="flex gap-3 leading-relaxed">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.75} aria-hidden />
            <span className="min-w-0 break-words">
              <span className="sr-only">{labels.address}: </span>
              {address}
            </span>
          </p>
          <p className="flex gap-3">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.75} aria-hidden />
            <a
              href={`tel:${phone.replace(/\s/g, '')}`}
              className="font-semibold text-primary underline-offset-2 transition hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="sr-only">{labels.phone}: </span>
              {phone}
            </a>
          </p>

          <div className="border-t border-outline-variant/20 pt-3">
            <p className="mb-2 flex items-center gap-2 font-label text-[10px] font-semibold uppercase tracking-widest text-outline">
              <Clock className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} aria-hidden />
              <span>{labels.hours}</span>
            </p>
            <dl className="grid grid-cols-1 gap-x-3 gap-y-1.5 text-xs sm:grid-cols-[minmax(0,7.5rem)_1fr] sm:text-sm">
              {hoursRows.map(({ key, day, range }) => (
                <div key={key} className="contents">
                  <dt className="font-medium text-on-surface/90">{day}</dt>
                  <dd className="text-on-surface-variant">{range}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <a
          href={routeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={routeAriaLabel}
          className="inline-flex min-h-[44px] w-full items-center justify-center border border-primary bg-primary px-4 py-3 font-label text-xs font-semibold uppercase tracking-[0.15em] text-on-primary transition hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.99] sm:tracking-[0.2em]"
        >
          {routeLabel}
        </a>
      </div>
    </article>
  );
}
