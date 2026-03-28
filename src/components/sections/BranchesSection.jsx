import { useState } from 'react';
import { branches } from '../../data/branches';
import { useLanguage } from '../../i18n/LanguageContext';
import { buildHoursRows } from '../../utils/branchHours';
import { getGoogleMapsDirectionsUrlForBranch } from '../../utils/mapLinks';
import { BranchCard } from '../ui/BranchCard';
import { BranchesMap } from '../ui/BranchesMap';
import { Container } from '../ui/Container';

export function BranchesSection() {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState(branches[0]?.id);

  const mapTitle = t.branches.mapIframeTitle;
  const mapLabel = t.branches.mapLabel;

  if (!branches.length) return null;

  return (
    <section
      id="branches"
      className="bg-surface-container px-4 py-20 sm:px-6 md:px-8 md:py-28 lg:px-20 lg:py-32"
      aria-labelledby="branches-heading"
    >
      <Container>
        <header className="mb-12 max-w-3xl md:mb-16">
          <span className="mb-3 block font-label text-xs uppercase tracking-[0.3em] text-outline md:mb-4">
            {t.branches.eyebrow}
          </span>
          <h2 id="branches-heading" className="font-headline text-3xl font-bold text-primary sm:text-4xl md:text-5xl">
            {t.branches.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-on-surface-variant md:text-lg">{t.branches.subtitle}</p>
        </header>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="flex flex-col gap-4 lg:col-span-5">
            {branches.map((b) => {
              const hoursRows = buildHoursRows(b.hours, t.branches.days);
              return (
                <BranchCard
                  key={b.id}
                  branchId={b.id}
                  name={b.name}
                  address={b.address}
                  phone={b.phone}
                  hoursRows={hoursRows}
                  isSelected={selectedId === b.id}
                  onSelect={() => setSelectedId(b.id)}
                  routeUrl={getGoogleMapsDirectionsUrlForBranch(b)}
                  routeLabel={t.branches.routeButton}
                  routeAriaLabel={`${t.branches.routeButton}: ${b.name}`}
                  labels={{
                    address: t.branches.labels.address,
                    phone: t.branches.labels.phone,
                    hours: t.branches.labels.hours,
                    branch: t.branches.labels.branch,
                  }}
                />
              );
            })}
          </div>

          <div className="min-h-[280px] lg:col-span-7">
            <p className="mb-2 font-label text-[10px] font-semibold uppercase tracking-widest text-outline lg:sr-only">
              {mapLabel}
            </p>
            <div className="ambient-shadow relative h-full min-h-[320px] overflow-hidden rounded-sm border border-outline-variant/20 bg-surface-container-lowest sm:min-h-[400px] lg:min-h-[480px]">
              <BranchesMap
                branches={branches}
                selectedId={selectedId}
                onBranchSelect={setSelectedId}
                ariaLabel={mapTitle}
                popupHint={t.branches.mapNoCoordsHint}
              />
            </div>
            <p className="mt-3 font-label text-[11px] leading-relaxed text-outline/80">{t.branches.mapHint}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
