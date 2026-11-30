import { createFileRoute } from '@tanstack/react-router'
import { LayananPage } from '../components/pages/SubPages'
import { breadcrumbLd, seoHead } from '../lib/seo'

export const Route = createFileRoute('/layanan')({
  head: () =>
    seoHead({
      title: 'Layanan Jual Beli AC & Elektronik Bekas – AC Makmur Jaya',
      description:
        'Layanan jual beli AC bekas, AC rusak, dan mati total serta elektronik bekas. Kirim foto dan lokasi, kami beri penawaran lalu ambil ke lokasi. WA 0831-5282-8047.',
      path: '/layanan',
      jsonLd: [
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Layanan', path: '/layanan' },
        ]),
      ],
    }),
  component: LayananPage,
})
