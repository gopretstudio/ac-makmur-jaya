import { useEffect, useState } from 'react'
import { WA_URL } from '../../lib/site'

export function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div
      className={`fixed right-5 bottom-5 z-[999] transition-opacity duration-300 ${
        show ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <button
        type="button"
        aria-label="Back To Top"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white shadow-[0_1px_8px_rgba(0,0,0,0.12)]"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg width="16" height="16" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
          <path d="M16 4.5 3.6 16.9l1.4 1.4 10-10V28h2V8.3l10 10 1.4-1.4z" />
        </svg>
      </button>
    </div>
  )
}

export function FloatingWhatsApp() {
  return (
    <div className="fixed right-[18px] bottom-[70px] z-[1000]">
      <a href={WA_URL} target="_blank" rel="noopener noreferrer">
        <div className="flex items-center">
          <div className="mr-[6px] rounded-[5px] bg-white px-3 py-[3px] font-[Arial,sans-serif] text-[12px] text-[#333] shadow-[-5px_10px_20px_rgba(0,0,0,0.1)]">
            Hubungi Kami!
          </div>
          <img src="/images/icon-wa.png" alt="Chat WhatsApp" width={51} height={51} className="h-[51px] w-[51px]" />
        </div>
      </a>
    </div>
  )
}
