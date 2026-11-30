import { createFileRoute } from '@tanstack/react-router'
import { BlogPost } from '../components/blog/BlogPost'

export const Route = createFileRoute('/jual-beli-ac-bekas-tangerang')({
  head: () => ({
    meta: [
      { title: 'Jual Beli AC Bekas Tangerang – AC Makmur Jaya' },
      {
        name: 'description',
        content:
          'AC Makmur Jaya | Jual Beli AC Bekas dan Barang Elektronik Lainnya di Tangerang. Hubungi: 083152828047',
      },
      { name: 'robots', content: 'max-image-preview:large' },
    ],
  }),
  component: PostAc,
})

function PostAc() {
  return (
    <BlogPost
      image="/images/artikel-1.jpg"
      date="Januari 12, 2026"
      title="Jual Beli AC Bekas Tangerang"
      blocks={[
        {
          type: 'p',
          text: 'Kebutuhan akan layanan jual beli AC bekas di Tangerang terus meningkat seiring dengan banyaknya rumah, kantor, dan tempat usaha yang melakukan penggantian atau pembaruan unit pendingin ruangan. AC yang sudah tidak terpakai, rusak, bahkan mati total sering kali hanya menumpuk dan memakan tempat, padahal masih memiliki nilai jual.',
        },
        {
          type: 'p',
          text: 'Di sinilah layanan jual beli AC bekas menjadi solusi praktis bagi masyarakat yang ingin menjual AC lama tanpa ribet dan dengan harga yang sesuai kondisi.',
        },
        { type: 'h3', text: 'Solusi Jual Beli AC Bekas di Tangerang' },
        {
          type: 'p',
          text: 'AC Makmur Jaya hadir sebagai penyedia layanan jual beli AC bekas di wilayah Tangerang dan sekitarnya. Kami melayani pembelian AC bekas dari berbagai merek dan tipe, baik yang masih berfungsi normal maupun yang mengalami kerusakan hingga mati total.',
        },
        {
          type: 'p',
          text: 'Proses yang kami tawarkan sangat sederhana. Penjual cukup mengirimkan foto AC dan lokasi, kemudian tim kami akan melakukan penilaian dan memberikan penawaran harga. Setelah terjadi kesepakatan, pengambilan barang dapat dilakukan langsung ke lokasi sehingga lebih efisien dan praktis.',
        },
        { type: 'h3', text: 'Menerima AC Bekas Segala Kondisi' },
        {
          type: 'p',
          text: 'Tidak hanya AC yang masih layak pakai, AC Makmur Jaya juga menerima AC rusak, AC mati total, serta AC yang sudah lama tidak digunakan. Setiap unit akan dinilai secara transparan sesuai kondisi fisik dan kelayakannya, sehingga pelanggan tetap mendapatkan harga yang wajar.',
        },
        {
          type: 'p',
          text: 'Selain AC, kami juga melayani jual beli berbagai barang elektronik bekas lainnya untuk kebutuhan rumah tangga maupun usaha.',
        },
        { type: 'h3', text: 'Layanan Profesional dan Respon Cepat' },
        {
          type: 'p',
          text: 'Kepercayaan pelanggan menjadi prioritas utama AC Makmur Jaya. Oleh karena itu, kami selalu mengutamakan respon cepat, komunikasi yang jelas, serta proses transaksi yang aman dan nyaman. Dengan layanan pengambilan langsung ke lokasi, pelanggan tidak perlu repot mengatur pengiriman sendiri.',
        },
        { type: 'h3', text: 'Pilihan Tepat Jual Beli AC Bekas Tangerang' },
        {
          type: 'p',
          text: 'Bagi Anda yang berada di wilayah Tangerang dan ingin menjual AC bekas, rusak, atau mati total, AC Makmur Jaya siap menjadi mitra terpercaya. Layanan yang mudah, harga yang sesuai, dan proses cepat menjadikan kami pilihan tepat untuk kebutuhan jual beli AC bekas di Tangerang.',
        },
      ]}
      nextTitle="Jual Barang Elektronik Bekas"
      nextHref="/jual-barang-elektronik-bekas"
      relatedTitle="Jual Barang Elektronik Bekas"
      relatedHref="/jual-barang-elektronik-bekas"
      relatedImage="/images/artikel-2.jpg"
    />
  )
}
