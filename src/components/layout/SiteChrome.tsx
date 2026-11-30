import { useState } from 'react'
import { MobileMenu } from './MobileMenu'
import { SearchOverlay } from './SearchOverlay'
import { SiteHeader } from './SiteHeader'
import { TopBar } from './TopBar'
import { BackToTop, FloatingWhatsApp } from './Widgets'

export function SiteChrome() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  return (
    <>
      <TopBar />
      <SiteHeader menuOpen={menuOpen} onOpenMenu={() => setMenuOpen(true)} onOpenSearch={() => setSearchOpen(true)} />
      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onSearch={() => {
          setMenuOpen(false)
          setSearchOpen(true)
        }}
      />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <FloatingWhatsApp />
      <BackToTop />
    </>
  )
}
