import { useCallback } from 'react';
import { Instagram, MapPin, Phone, Send } from 'lucide-react';
import { contactChannels, contactMapImage } from '../../data/contact';
import { useLanguage } from '../../i18n/LanguageContext';
import { ContactItem } from '../ui/ContactItem';
import { Button } from '../ui/Button';

const ICON_MAP = {
  Phone,
  Send,
  Instagram,
  MapPin,
};

export function ContactSection() {
  const { t } = useLanguage();

  const onSubmit = useCallback((e) => {
    e.preventDefault();
    // Wire to API later: const form = new FormData(e.currentTarget)
  }, []);

  return (
    <section id="contact" className="bg-surface px-4 py-20 sm:px-6 md:px-8 md:py-28 lg:px-20 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2
            id="contact-heading"
            className="mb-6 font-headline text-3xl font-bold text-primary sm:text-4xl"
          >
            {t.contact.title}
          </h2>
          <p className="mb-10 text-on-surface-variant lg:mb-12">{t.contact.intro}</p>
          <div className="space-y-8">
            {contactChannels.map((ch) => {
              const Icon = ICON_MAP[ch.icon];
              const label = t.contact.labels[ch.id];
              return (
                <ContactItem
                  key={ch.id}
                  icon={Icon}
                  label={label}
                  value={ch.value}
                  href={ch.href}
                  external={ch.external}
                />
              );
            })}
          </div>
        </div>

        <div className="relative overflow-hidden bg-surface-container p-6 sm:p-8 md:p-12 lg:col-span-7">
          <div className="relative z-10">
            <h3 className="mb-6 font-headline text-2xl font-bold text-primary sm:mb-8">{t.contact.formTitle}</h3>
            <form className="space-y-6" onSubmit={onSubmit} noValidate>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <label className="sr-only" htmlFor="contact-name">
                  {t.contact.namePlaceholder}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  className="w-full border-0 border-b border-outline/20 bg-surface-container-low p-4 transition-all placeholder:text-outline focus:border-primary focus:bg-white focus:ring-0"
                  placeholder={t.contact.namePlaceholder}
                  type="text"
                />
                <label className="sr-only" htmlFor="contact-phone">
                  {t.contact.phonePlaceholder}
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  autoComplete="tel"
                  className="w-full border-0 border-b border-outline/20 bg-surface-container-low p-4 transition-all placeholder:text-outline focus:border-primary focus:bg-white focus:ring-0"
                  placeholder={t.contact.phonePlaceholder}
                  type="tel"
                />
              </div>
              <label className="sr-only" htmlFor="contact-message">
                {t.contact.messagePlaceholder}
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                className="w-full border-0 border-b border-outline/20 bg-surface-container-low p-4 transition-all placeholder:text-outline focus:border-primary focus:bg-white focus:ring-0"
                placeholder={t.contact.messagePlaceholder}
              />
              <Button variant="solid" size="lg" type="submit" className="w-full tracking-[0.15em] sm:tracking-[0.2em]">
                {t.contact.submit}
              </Button>
            </form>
          </div>
          <div className="mt-10 h-56 w-full overflow-hidden grayscale contrast-75 brightness-90 sm:mt-12 sm:h-64">
            <img
              src={contactMapImage}
              alt={t.contact.mapAlt}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
