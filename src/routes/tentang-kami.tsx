import { createFileRoute } from '@tanstack/react-router'
import { TentangKamiPage } from '../components/pages/SubPages'
import { breadcrumbLd, seoHead } from '../lib/seo'

export const Route = createFileRoute('/tentang-kami')({
  head: () =>
    seoHead({
      title: 'Tentang Kami – AC Makmur Jaya',
      description:
        'Profil AC Makmur Jaya: usaha jual beli AC bekas dan barang elektronik bekas di Tangerang dan Jakarta, menerima segala kondisi dengan harga wajar.',
      path: '/tentang-kami',
      jsonLd: [
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Tentang Kami', path: '/tentang-kami' },
        ]),
      ],
    }),
  component: TentangKamiPage,
})
