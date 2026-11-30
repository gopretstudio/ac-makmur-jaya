import { createFileRoute } from '@tanstack/react-router'
import { KontakPage } from '../components/pages/SubPages'
import { breadcrumbLd, seoHead } from '../lib/seo'

export const Route = createFileRoute('/kontak')({
  head: () =>
    seoHead({
      title: 'Kontak & Alamat – AC Makmur Jaya',
      description:
        'Hubungi AC Makmur Jaya untuk jual AC bekas atau elektronik bekas: WhatsApp/telepon 0831-5282-8047, email, dan alamat di Sindangsari, Pasar Kemis, Tangerang.',
      path: '/kontak',
      jsonLd: [
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Kontak', path: '/kontak' },
        ]),
      ],
    }),
  component: KontakPage,
})
