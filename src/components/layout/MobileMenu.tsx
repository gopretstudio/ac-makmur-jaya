import { Link, useRouterState } from '@tanstack/react-router'
import { useEffect } from 'react'
import { NAV_LINKS } from '../../content/nav'
import { Icon } from '../ui/Sprite'

export function MobileMenu({ open, onClose, onSearch }: { open: boolean; onClose: () => void; onSearch: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <div
      className={`fixed inset-0 z-[11110] overflow-hidden transition-opacity duration-200 lg:hidden ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!open}
    >
      <button type="button" aria-label="Tutup menu" className="absolute inset-0 bg-black/10" onClick={onClose} />
      <div
        className={`absolute top-0 right-0 h-full w-[300px] max-w-[77%] overflow-y-auto bg-white transition-transform duration-200 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={onClose}
          className="absolute top-[18px] right-[20px] flex h-9 w-9 items-center justify-center text-[26px] leading-none text-[#333]"
        >
          <svg
            aria-hidden="true"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
          >
            <path d="M4 4l16 16M20 4L4 20" />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Search"
          onClick={onSearch}
          className="mt-[60px] ml-[26px] inline-block text-[19px] leading-[19px] text-[#111]"
        >
          <Icon name="tf-fas-search" />
        </button>
        <nav className="mt-[16px] px-[26px]">
          <ul>
            {NAV_LINKS.map((item) => (
              <li key={item.href} className="border-b border-[#e5e5e5] last:border-b-0">
                <Link
                  to={item.href}
                  className={`block py-[9.12px] pl-[6px] text-[15.2px] leading-[22.8px] ${
                    pathname === item.href ? 'text-accent' : 'text-[#3d3d3d]'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
