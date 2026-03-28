import { Helmet } from 'react-helmet-async';
import { useMemo } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { branches } from '../../data/branches';
import { buildFurnitureStoreJsonLd } from '../../data/seoJsonLd';

const DEFAULT_SITE = 'https://munosibmebel.uz';

function getSiteUrl() {
  try {
    return (import.meta.env.VITE_SITE_URL || DEFAULT_SITE).replace(/\/$/, '');
  } catch {
    return DEFAULT_SITE;
  }
}

function getOgImage() {
  try {
    return import.meta.env.VITE_OG_IMAGE || '';
  } catch {
    return '';
  }
}

const LOCALE_MAP = { uz: 'uz_UZ', ru: 'ru_RU', en: 'en_US' };

export function Seo() {
  const { lang, t } = useLanguage();
  const siteUrl = getSiteUrl();
  const canonical = `${siteUrl}/`;
  const ogImage = getOgImage();
  const locale = LOCALE_MAP[lang] ?? 'en_US';

  const jsonLd = useMemo(
    () =>
      buildFurnitureStoreJsonLd({
        siteUrl,
        locale,
        branches,
        businessName: 'Munosib Mebel',
      }),
    [siteUrl, locale],
  );

  const jsonLdString = useMemo(() => JSON.stringify(jsonLd), [jsonLd]);

  const seo = t.seo;

  return (
    <Helmet prioritizeSeoTags htmlAttributes={{ lang }}>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="keywords" content={seo.keywords} />
      <meta name="robots" content="index,follow" />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Munosib Mebel" />
      <meta property="og:locale" content={locale} />
      <meta property="og:title" content={seo.ogTitle} />
      <meta property="og:description" content={seo.ogDescription} />
      <meta property="og:url" content={canonical} />
      {ogImage ? <meta property="og:image" content={ogImage} /> : null}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.twitterTitle} />
      <meta name="twitter:description" content={seo.twitterDescription} />
      {ogImage ? <meta name="twitter:image" content={ogImage} /> : null}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString }} />
    </Helmet>
  );
}
