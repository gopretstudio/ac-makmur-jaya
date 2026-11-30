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
import { seoHead } from '../lib/seo'

export const Route = createFileRoute('/')({
  head: () =>
    seoHead({
      title: 'Jual Beli AC Bekas Tangerang – AC Makmur Jaya',
      description:
        'Jual beli AC bekas & elektronik bekas di Tangerang dan Jakarta. Terima AC rusak atau mati total, ambil langsung ke lokasi. WA 0831-5282-8047.',
      path: '/',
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
