import { createFileRoute } from '@tanstack/react-router'
import { BlogPost } from '../components/blog/BlogPost'
import { articleLd, breadcrumbLd, seoHead } from '../lib/seo'

export const Route = createFileRoute('/jual-barang-elektronik-bekas')({
  head: () =>
    seoHead({
      title: 'Jual Barang Elektronik Bekas – AC Makmur Jaya',
      description:
        'Jual barang elektronik bekas di Tangerang dan Jakarta: kulkas, mesin cuci, TV, komputer. Penawaran wajar dan pengambilan langsung ke lokasi Anda.',
      path: '/jual-barang-elektronik-bekas',
      type: 'article',
      image: 'https://www.acmakmurjaya.com/images/artikel-2.jpg',
      jsonLd: [
        articleLd({
          headline: 'Jual Barang Elektronik Bekas',
          description:
            'Cara menjual barang elektronik bekas di Tangerang dan Jakarta: jenis barang yang diterima, penawaran harga, dan pengambilan ke lokasi.',
          image: '/images/artikel-2.jpg',
          path: '/jual-barang-elektronik-bekas',
        }),
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Jual Barang Elektronik Bekas', path: '/jual-barang-elektronik-bekas' },
        ]),
      ],
    }),
  component: PostElt,
})

function PostElt() {
  return (
    <BlogPost
      image="/images/artikel-2.jpg"
      date="Januari 12, 2026"
      title="Jual Barang Elektronik Bekas"
      blocks={[
        {
          type: 'p',
          text: 'Barang elektronik bekas sering kali menumpuk di rumah, kantor, maupun tempat usaha karena sudah tidak terpakai, rusak, atau diganti dengan unit baru. Banyak orang tidak menyadari bahwa barang elektronik tersebut masih memiliki nilai jual jika dijual ke pihak yang tepat. Layanan jual beli barang elektronik bekas menjadi solusi praktis untuk mengosongkan ruang sekaligus mendapatkan keuntungan.',
        },
        {
          type: 'p',
          text: 'Dengan proses yang tepat, penjualan barang elektronik bekas dapat dilakukan secara mudah, cepat, dan aman tanpa harus repot mencari pembeli sendiri.',
        },
        { type: 'h3', text: 'Solusi Jual Barang Elektronik Bekas di Tangerang dan Jakarta' },
        {
          type: 'p',
          text: 'AC Makmur Jaya hadir sebagai penyedia layanan jual beli barang elektronik bekas yang melayani wilayah Tangerang dan Jakarta. Kami menerima berbagai jenis barang elektronik bekas dari rumah tangga, perkantoran, hingga tempat usaha.',
        },
        {
          type: 'p',
          text: 'Pelanggan cukup mengirimkan foto barang dan lokasi. Setelah dilakukan penilaian kondisi, kami akan memberikan penawaran harga yang sesuai. Jika harga telah disepakati, pengambilan barang dapat dilakukan langsung ke lokasi pelanggan.',
        },
        { type: 'h3', text: 'Menerima Barang Elektronik Bekas Berbagai Kondisi' },
        {
          type: 'p',
          text: 'Kami menerima barang elektronik bekas dalam kondisi masih berfungsi, rusak ringan, hingga rusak berat. Setiap barang dinilai secara transparan berdasarkan kondisi fisik dan kelayakan fungsi. Hal ini memungkinkan pelanggan tetap mendapatkan harga yang layak sesuai dengan kondisi barang yang dijual.',
        },
        {
          type: 'p',
          text: 'Selain barang elektronik rumah tangga, AC Makmur Jaya juga melayani pembelian barang elektronik bekas dari kantor dan usaha lainnya.',
        },
        { type: 'h3', text: 'Layanan Profesional dan Respon Cepat' },
        {
          type: 'p',
          text: 'AC Makmur Jaya mengutamakan pelayanan yang cepat dan profesional. Komunikasi yang jelas, proses yang praktis, serta pengambilan langsung ke lokasi menjadi keunggulan layanan kami. Dengan sistem kerja yang efisien, pelanggan tidak perlu repot mengurus pengiriman barang sendiri.',
        },
        { type: 'h3', text: 'Pilihan Tepat Jual Barang Elektronik Bekas' },
        {
          type: 'p',
          text: 'Bagi Anda yang ingin menjual barang elektronik bekas di wilayah Tangerang dan Jakarta, AC Makmur Jaya siap menjadi mitra terpercaya. Proses mudah, penawaran harga yang sesuai, dan pelayanan yang responsif menjadikan kami pilihan tepat untuk kebutuhan jual beli barang elektronik bekas.',
        },
      ]}
      nextTitle="Jual Beli AC Bekas Tangerang"
      nextHref="/jual-beli-ac-bekas-tangerang"
      relatedTitle="Jual Beli AC Bekas Tangerang"
      relatedHref="/jual-beli-ac-bekas-tangerang"
      relatedImage="/images/artikel-1.jpg"
    />
  )
}
