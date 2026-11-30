import { ADDRESS, MAPS_URL, PHONE_DISPLAY, WA_URL } from './site'

export const SITE_URL = 'https://www.acmakmurjaya.com'
export const SITE_NAME = 'AC Makmur Jaya'
export const SITE_EMAIL = 'acmakmurjaya.official@gmail.com'
export const SITE_PHONE = PHONE_DISPLAY
export const SITE_PHONE_E164 = '+6283152828047'
export const SITE_IMAGE = `${SITE_URL}/images/og-image.jpg`

const AREA_SERVED = ['Tangerang', 'Kabupaten Tangerang', 'Tangerang Selatan', 'Jakarta']

/** Meta + canonical + JSON-LD untuk satu halaman. */
export function seoHead({
  title,
  description,
  path,
  type = 'website',
  image = SITE_IMAGE,
  jsonLd = [],
}: {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  image?: string
  jsonLd?: Record<string, unknown>[]
}) {
  const url = `${SITE_URL}${path}`
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1' },
      { property: 'og:type', content: type },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:locale', content: 'id_ID' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: `${SITE_NAME} — jual beli AC bekas dan elektronik bekas` },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
    ],
    links: [
      { rel: 'canonical', href: url },
      { rel: 'alternate', hrefLang: 'id', href: url },
    ],
    scripts: jsonLd.map((data) => ({ type: 'application/ld+json', children: JSON.stringify(data) })),
  }
}

/** LocalBusiness — dipasang di semua halaman lewat root. */
export const localBusinessLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#business`,
  name: SITE_NAME,
  description:
    'Usaha jual beli AC bekas dan barang elektronik bekas di Tangerang dan Jakarta. Menerima AC rusak maupun mati total, pengambilan langsung ke lokasi.',
  url: SITE_URL,
  telephone: SITE_PHONE_E164,
  email: SITE_EMAIL,
  image: SITE_IMAGE,
  logo: `${SITE_URL}/images/logo.png`,
  hasMap: MAPS_URL,
  currenciesAccepted: 'IDR',
  paymentAccepted: 'Tunai, Transfer Bank',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jl. Perum Taman Walet Blok SN 23 No. 2, RT.007/RW.010, Sindangsari',
    addressLocality: 'Kabupaten Tangerang',
    addressRegion: 'Banten',
    postalCode: '15560',
    addressCountry: 'ID',
  },
  areaServed: AREA_SERVED.map((name) => ({ '@type': 'City', name })),
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: SITE_PHONE_E164,
    contactType: 'sales',
    areaServed: 'ID',
    availableLanguage: ['id'],
  },
  knowsAbout: ['jual beli AC bekas', 'AC rusak', 'barang elektronik bekas', 'AC mati total'],
}

export const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: 'id-ID',
  publisher: { '@id': `${SITE_URL}/#business` },
}

/** BreadcrumbList untuk halaman selain beranda. */
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

/** BlogPosting untuk halaman artikel. */
export function articleLd({
  headline,
  description,
  image,
  path,
  datePublished = '2026-01-12',
}: {
  headline: string
  description: string
  image: string
  path: string
  datePublished?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${SITE_URL}${path}#article`,
    headline,
    description,
    image: `${SITE_URL}${image}`,
    inLanguage: 'id-ID',
    datePublished,
    dateModified: datePublished,
    mainEntityOfPage: `${SITE_URL}${path}`,
    author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    publisher: { '@id': `${SITE_URL}/#business` },
  }
}

/** Alamat & telepon mentah untuk dipakai di tempat lain. */
export const POSTAL_ADDRESS = ADDRESS
export { WA_URL }
