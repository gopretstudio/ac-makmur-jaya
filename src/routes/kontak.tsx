import { createFileRoute } from '@tanstack/react-router'
import { KontakPage } from '../components/pages/SubPages'

export const Route = createFileRoute('/kontak')({
  head: () => ({
    meta: [
      { title: 'Kontak – Jual Beli AC Bekas Tangerang' },
      {
        name: 'description',
        content:
          'AC Makmur Jaya | Jual Beli AC Bekas dan Barang Elektronik Lainnya di Tangerang. Hubungi: 083152828047',
      },
      { name: 'robots', content: 'max-image-preview:large' },
    ],
  }),
  component: KontakPage,
})
