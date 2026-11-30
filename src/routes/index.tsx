import { createFileRoute } from '@tanstack/react-router'
import { About } from '../components/sections/About'
import { Artikel } from '../components/sections/Articles'
import { ArtikelStrip } from '../components/sections/BreadcrumbBar'
import { Gallery } from '../components/sections/Gallery'
import { Hero } from '../components/sections/Hero'
import { MapSection } from '../components/sections/MapSection'
import { SubBanner } from '../components/sections/PageHero'
import { Services } from '../components/sections/Services'
import { WelcomeBand } from '../components/sections/WelcomeBand'
import { WhyUs } from '../components/sections/WhyUs'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      {
        title: 'Jual Beli AC Bekas Tangerang – AC Makmur Jaya',
      },
      {
        name: 'description',
        content:
          'AC Makmur Jaya | Jual Beli AC Bekas dan Barang Elektronik Lainnya di Tangerang. Hubungi: 083152828047',
      },
      {
        name: 'keywords',
        content:
          'AC Makmur Jaya, jual beli ac bekas tangerang, jual beli ac bekas jakarta, jual barang barang elektronik bekas, jual beli AC bekas, jual AC rusak, jual AC mati total, terima AC tidak terpakai, beli AC bekas, jual beli barang elektronik bekas, jual elektronik bekas Tangerang, jual elektronik bekas Jakarta, jual beli AC bekas Jabodetabek, harga AC bekas Tangerang, jual AC rusak di Tangerang, terima AC bekas datang ke lokasi, tempat jual barang bekas Jakarta, jual beli barang bekas Jakarta, jual beli barang bekas tangerang, jual barang elektronik bekas',
      },
      { name: 'robots', content: 'max-image-preview:large' },
      { name: 'generator', content: 'WordPress 7.1.3' },
      { name: 'google-site-verification', content: '_tj7GnDRw57JIxshqco0ijSqXLugSlSYBKpCcOtIy28' },
    ],
    links: [{ rel: 'canonical', href: 'https://www.acmakmurjaya.com/' }],
  }),
  component: HomePage,
})

function HomePage() {
  return (
    <main>
      <Hero />
      <WelcomeBand />
      <About />
      <WhyUs />
      <Services />
      <Gallery />
      <SubBanner />
      <ArtikelStrip />
      <Artikel />
      <MapSection />
    </main>
  )
}
