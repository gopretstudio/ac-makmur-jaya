import { Link, useRouterState } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../../content/nav'
import { Icon } from '../ui/Sprite'

export function SiteHeader({
  menuOpen,
  onOpenMenu,
  onOpenSearch,
}: {
  menuOpen: boolean
  onOpenMenu: () => void
  onOpenSearch: () => void
}) {
  const [compact, setCompact] = useState(false)
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div
      id="headerwrap"
      className={`sticky top-0 z-[999] shadow-[0_10px_30px_rgba(0,0,0,0.04)] ${
        compact ? 'hdr-blur bg-white/90' : 'bg-white'
      }`}
    >
      <header
        className={`pw flex items-start justify-between lg:items-center ${
          compact ? 'pt-[17px] pb-[23.78px] lg:pt-[12.5px] lg:pb-[12.5px]' : 'pt-4 pb-4'
        }`}
      >
        <div className="header-bar">
          <div id="site-logo">
            <Link to="/" title="Jual Beli AC Bekas Tangerang" className="block">
              <img
                src="/images/logo.png"
                alt="AC Makmur Jaya"
                width={1057}
                height={236}
                className={`block w-auto lg:mb-[7.7px] ${compact ? 'h-[40px] lg:h-[59.8px]' : 'h-[59.8px]'}`}
              />
            </Link>
          </div>
        </div>

        {/* desktop navigation */}
        <div className="hidden items-center lg:flex">
          <nav aria-label="Primary">
            <ul className="mr-[10px] flex items-center">
              {NAV_LINKS.map((item) => (
                <li key={item.href} className="relative inline-block">
                  <Link
                    to={item.href}
                    className={`block px-[12.16px] py-[7.6px] text-[15.2px] leading-[28.8px] font-medium capitalize transition-colors ${
                      pathname === item.href ? 'text-accent' : 'text-[#3d3d3d] hover:text-accent'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            aria-label="Search"
            onClick={onOpenSearch}
            className="ml-[3px] block rounded-full p-[10px] text-[19px] leading-[19px]"
          >
            <Icon name="tf-fas-search" />
          </button>
        </div>

        {/* mobile hamburger */}
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={onOpenMenu}
          className="mt-[3px] rounded-full p-[10px] text-black lg:hidden"
        >
          <svg
            aria-hidden="true"
            width="25"
            height="18"
            viewBox="0 0 25 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M0 1h25M0 9h25M0 17h25" />
          </svg>
        </button>
      </header>
    </div>
  )
}
