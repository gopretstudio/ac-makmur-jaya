import { createFileRoute } from '@tanstack/react-router'
import { LayananPage } from '../components/pages/SubPages'

export const Route = createFileRoute('/layanan')({
  head: () => ({
    meta: [
      { title: 'Layanan – Jual Beli AC Bekas Tangerang' },
      {
        name: 'description',
        content:
          'AC Makmur Jaya | Jual Beli AC Bekas dan Barang Elektronik Lainnya di Tangerang. Hubungi: 083152828047',
      },
      { name: 'robots', content: 'max-image-preview:large' },
    ],
  }),
  component: LayananPage,
})
