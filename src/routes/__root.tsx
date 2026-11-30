import { createRootRoute, HeadContent, Link, Scripts } from '@tanstack/react-router'
import { SiteChrome } from '../components/layout/SiteChrome'
import { SiteFooter } from '../components/layout/SiteFooter'
import { Sprite } from '../components/ui/Sprite'
import { localBusinessLd, websiteLd } from '../lib/seo'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, minimum-scale=1' },
      { name: 'theme-color', content: '#09235e' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', type: 'image/png', href: '/images/favicon.png' },
      { rel: 'apple-touch-icon', href: '/images/favicon.png' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'sitemap', type: 'application/xml', href: '/sitemap.xml' },
    ],
    scripts: [localBusinessLd, websiteLd].map((data) => ({
      type: 'application/ld+json',
      children: JSON.stringify(data),
    })),
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

function NotFound() {
  return (
    <main>
      <div className="pw py-[120px] text-center">
        <h1 className="font-display text-[36px] leading-[47px] font-semibold">Halaman tidak ditemukan</h1>
        <p className="mt-[16px]">Halaman yang Anda cari tidak tersedia atau sudah dipindahkan.</p>
        <div className="mt-[24px]">
          <Link to="/" className="btn">
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </main>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <HeadContent />
      </head>
      <body>
        <Sprite />
        <SiteChrome />
        {children}
        <SiteFooter />
        <Scripts />
      </body>
    </html>
  )
}
