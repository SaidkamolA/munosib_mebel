import { useLanguage } from '../../i18n/LanguageContext';

const LANGS = [
  { code: 'uz', label: 'UZ' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export function LanguageSwitcher({ className = '', compact = false }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`flex items-center gap-1 ${className}`.trim()}
      role="group"
      aria-label="Language"
    >
      {LANGS.map(({ code, label }, index) => (
        <span key={code} className="flex items-center">
          {index > 0 ? (
            <span className="mx-1 text-outline/60" aria-hidden>
              |
            </span>
          ) : null}
          <button
            type="button"
            onClick={() => setLang(code)}
            className={`rounded px-1.5 py-0.5 font-label text-xs uppercase tracking-widest transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              lang === code
                ? 'font-semibold text-primary'
                : 'text-outline hover:text-primary'
            }`}
            aria-pressed={lang === code}
            aria-label={`Language: ${label}`}
          >
            {label}
          </button>
        </span>
      ))}
      {!compact ? (
        <span className="sr-only">Current language: {lang.toUpperCase()}</span>
      ) : null}
    </div>
  );
}
