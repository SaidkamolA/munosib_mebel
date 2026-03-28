/**
 * JSON-LD (schema.org) — FurnitureStore + branch departments.
 * Edit `SHARED_PHONE`, opening hours, or branch list in `branches.js`.
 */

const SHARED_PHONE = '+998333739333';

/**
 * Opening hours (shared across branches) — matches branch card schedule.
 */
const OPENING_HOURS_SPEC = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    opens: '09:00',
    closes: '18:00',
  },
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: 'Friday',
    opens: '09:00',
    closes: '12:00',
  },
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: 'Friday',
    opens: '14:00',
    closes: '18:00',
  },
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Saturday', 'Sunday'],
    opens: '09:00',
    closes: '18:00',
  },
];

/**
 * @param {object} params
 * @param {string} params.siteUrl
 * @param {string} params.locale
 * @param {Array<{
 *   id: number,
 *   name: string,
 *   address: string,
 *   phone?: string,
 *   lat?: number | null,
 *   lng?: number | null,
 * }>} params.branches
 * @param {string} params.businessName
 */
export function buildFurnitureStoreJsonLd({ siteUrl, locale, branches, businessName }) {
  const department = branches.map((b) => {
    const dept = {
      '@type': 'FurnitureStore',
      name: b.name,
      telephone: (b.phone || SHARED_PHONE).replace(/\s/g, ''),
      address: {
        '@type': 'PostalAddress',
        streetAddress: b.address,
        addressLocality: 'Tashkent',
        addressCountry: 'UZ',
      },
      openingHoursSpecification: OPENING_HOURS_SPEC,
    };
    if (b.lat != null && b.lng != null) {
      dept.geo = {
        '@type': 'GeoCoordinates',
        latitude: b.lat,
        longitude: b.lng,
      };
    }
    return dept;
  });

  return {
    '@context': 'https://schema.org',
    '@type': 'FurnitureStore',
    name: businessName,
    url: siteUrl,
    telephone: SHARED_PHONE,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Tashkent',
      addressRegion: 'Tashkent',
      addressCountry: 'UZ',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Uzbekistan',
    },
    openingHoursSpecification: OPENING_HOURS_SPEC,
    department,
    sameAs: ['https://instagram.com/munosibmebel.uz', 'https://t.me/munosib_mebel'],
    inLanguage: locale,
  };
}
