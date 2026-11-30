export const ARTICLES = [
  {
    image: '/images/artikel-2.jpg',
    date: 'Januari 12, 2026',
    title: 'Jual Barang Elektronik Bekas',
    excerpt: 'Barang elektronik bekas sering kali menumpuk di rumah, kantor, maupun […]',
    href: '/jual-barang-elektronik-bekas' as const,
  },
  {
    image: '/images/artikel-1.jpg',
    date: 'Januari 12, 2026',
    title: 'Jual Beli AC Bekas Tangerang',
    excerpt: 'Kebutuhan akan layanan jual beli AC bekas di Tangerang terus […]',
    href: '/jual-beli-ac-bekas-tangerang' as const,
  },
]

/** Ringkasan artikel untuk sidebar blog dan kolom footer. */
export const RECENT_POSTS = ARTICLES.map(({ title, href, image }) => ({ title, href, image }))
